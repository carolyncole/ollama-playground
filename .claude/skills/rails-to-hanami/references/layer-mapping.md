# Layer-by-layer mapping, with real before/after code

All snippets below are lightly adapted from an actual completed migration (`pulibrary/orcid_princeton` → `pulibrary/orcid_princeton_hanami`), not invented for illustration. Where a Rails snippet is shown, it's the literal code that was ported; where only Hanami is shown, the Rails equivalent was materially the same shape (e.g. rake task bodies). §§13-18, and the Login-link CSRF/failure-route material partway through §4, are the exception — that first migration's PR history never had to show them (sessions, static assets, and the `hanami` CLI itself were already set up long before the PRs this skill was built from, its own OmniAuth login flow was never actually clicked through end to end by a real browser in CI, its actions' `params do` schemas were never actually enforced against invalid input, its forms were apparently never converted off hand-written HTML onto `Hanami::Helpers::FormHelper`, it never hit a case where the original `.json.jbuilder` templates it would have ported were simply gone, and it never had to wire up a real client-side JS component library through `hanami-assets` from a cold start), so that material comes from separately porting a second, much simpler Rails app's one CRUD resource (plus a real SSO login, plus real params validation, plus a real form-helpers conversion, plus a from-scratch JSON format once the jbuilder originals turned out to be unrecoverable, plus a `hanami-assets`/Vue/lux-design-system pipeline once a plain `Rack::Static` mount turned out not to be enough) all the way through on Hanami 3 and writing down what broke.

## Table of contents
1. Directory structure
2. Models → Relations / Repos / Structs / Migrations
3. Controllers → Actions
4. Authentication (Devise/OmniAuth → Warden/OmniAuth)
5. Authorization (rolify → relations + struct + guard hook)
6. JSON rendering (jbuilder kept, wired through Tilt — or serialized directly when there's no template to keep)
7. Views/templates (ERB kept, view class becomes a presenter)
8. Rake tasks
9. Testing
10. Service objects vs. operations
11. Deployment (Capistrano)
12. The operations/dry-monads idiom in depth
13. CLI tooling: `hanami generate`, and what it doesn't scaffold for you
14. Serving static files without `hanami-assets`
15. Sessions and flash — not automatic
16. `params do ... end` — declaring a schema doesn't enforce it
17. Form helpers (`Hanami::Helpers::FormHelper`) instead of hand-written HTML
18. `hanami-assets`: wiring up a real JS component library (Vue/lux-design-system)

---

## 1. Directory structure

| Rails | Hanami |
|---|---|
| `app/models/*.rb` | `app/relations/*.rb`, `app/repos/*.rb`, `app/structs/*.rb` |
| `app/controllers/books_controller.rb` | `app/actions/books/<verb>.rb` — **plural**, matching the controller it came from |
| `app/views/books/**/*.html.erb`, `app/helpers/*.rb` | `app/templates/books/**/*.html.erb`, `app/views/books/**/*.rb` — same plural directory as the controller/action it's paired with |
| `config/routes.rb` (resourceful DSL) | `config/routes.rb` (`Hanami::Routes`, every path spelled out explicitly) |
| `db/migrate/*.rb`, `db/schema.rb` | `config/db/migrate/*.rb` (same filenames), `config/db/structure.sql` |
| `lib/tasks/*.rake` | `lib/tasks/*.rake` (same path — see §8 for why not `rakelib/`) |
| `config/initializers/*.rb` | folded into `config/app.rb` (middleware, OmniAuth, CSP) and `config/settings.rb` (`Hanami::Settings` subclass) |
| `config/deploy*.rb`, `Capfile` | same paths, same Capistrano (§11) |
| `spec/models`, `spec/controllers`, `spec/requests` | `spec/structs`, `spec/repos`, `spec/operations`, `spec/actions`, `spec/views`, `spec/requests`, `spec/system` |
| `app/services/*.rb` | `app/service/*.rb` (singular — non-fallible POROs) **or** `app/operations/*.rb` (fallible, Success/Failure) |
| — | `app/action.rb`, `app/view.rb`, `app/operation.rb` — app-wide base classes |
| — | `app/db/relation.rb`, `app/db/repo.rb`, `app/db/struct.rb` — tiny abstract bases to subclass `Hanami::DB::*` once |

If you generated the Hanami app with `hanami new`, these base classes and empty dirs (`.keep` files) already exist — fill them in, don't recreate the scaffold.

**Name the resource directory under `app/actions/`, `app/views/`, and `app/templates/` the same plural noun Rails already uses for the controller** (`BooksController` → `app/actions/books/`, not `app/actions/book/`). Hanami doesn't enforce either choice — the action key in `config/routes.rb` (`to: "books.index"`) just has to match whatever directory name you pick, and the generators, routing, and view auto-render all work identically either way — so nothing *breaks* if you pick singular, it's just gratuitously inconsistent with the Rails app you're porting from, and inconsistent with every other Hanami tutorial/example you'll find, which follow Rails' plural convention. The reference migration this skill is otherwise built from actually used singular directories throughout (`app/actions/user/`, `app/views/user/`) — that's a real deviation from Rails' own convention worth not repeating, not a pattern to copy. If you generate into a singular directory before catching this, fixing it is a pure `git mv` of the three directories plus a one-line `module` rename per file (see §3) — no routing or auto-render logic to untangle, since both are driven by the directory/class name you choose.

---

## 2. Models → Relations / Repos / Structs / Migrations

A Rails model decomposes into four pieces. Introduce them together for the first model; for associated models added later (roles, tokens), each gets its own small PR/commit once the core model is stable.

**Relation** — schema + associations only, no behavior:
```ruby
module OrcidPrinceton
  module Relations
    class Users < OrcidPrinceton::DB::Relation
      schema :users, infer: true do
        associations do
          has_many :users_roles
          has_many :roles, through: :users_roles
        end
      end
    end
  end
end
```

**Repo** — all querying and persistence (this replaces `User.find`/`.create`/`.where` and Rails class methods like `User.from_cas`). ROM does **not** auto-manage `created_at`/`updated_at` — set them by hand in every write method:
```ruby
class UserRepo < OrcidPrinceton::DB::Repo
  def get(id) = user_with_roles_and_tokens.by_pk(id).one!

  def create(attributes)
    attributes[:created_at] = Time.now
    attributes[:updated_at] = Time.now
    users.changeset(:create, attributes).commit
  end

  def update(id, attributes)
    attributes[:updated_at] = Time.now
    users.by_pk(id).changeset(:update, attributes).commit
    get(id)
  end

  def user_with_roles_and_tokens = users.combine(:roles).combine(:tokens)
end
```

**Struct** — the immutable read-only entity the repo returns. Rails instance methods that are pure logic over attributes (no persistence) move here:
```ruby
class User < OrcidPrinceton::DB::Struct
  def admin? = (@admin ||= roles.any? { |role| role.name == 'admin' })
  def tokens_expired? = tokens.all?(&:expired?)
  def valid_token = tokens.reject(&:expired?).first
end
```
Structs are immutable (`Dry::Struct` under the hood) — anything that needs to *save* state belongs in the repo or an operation, never in the struct.

A value object that isn't backed by any DB relation (a report row, a DTO) is still a struct, just a plain `Dry::Struct` rather than `OrcidPrinceton::DB::Struct`:
```ruby
class PeopleSoftRow < Dry::Struct
  attribute :full_name, Types::String
  attribute :university_id, Types::String.optional
end
```

**Migration** — same filename/timestamp as the original Rails migration (keeps history comparable across both codebases), rewritten from `ActiveRecord::Migration` to `ROM::SQL.migration`:
```ruby
# config/db/migrate/20231009181647_create_users.rb
ROM::SQL.migration do
  change do
    create_table :users do
      primary_key :id
      column(:uid, String, null: false, index: true, unique: true)
      column(:created_at, :timestamp, null: false)
      column(:updated_at, :timestamp, null: false)
    end
  end
end
```
For a single-column `add_column` migration, write explicit `up`/`down` blocks rather than relying on `change` reversibility:
```ruby
ROM::SQL.migration do
  up   { add_column :users, :email, String }
  down { drop_column :users, :email }
end
```
Join tables (Rails `has_many :through` via a gem like `rolify`) become a third explicit relation with `belongs_to` on both sides — there's no polymorphic-association magic in plain ROM:
```ruby
class UsersRoles < OrcidPrinceton::DB::Relation
  schema :users_roles, infer: true do
    associations do
      belongs_to :user
      belongs_to :role
    end
  end
end
```

---

## 3. Controllers → Actions

Every controller action becomes its own class, `app/actions/<controller>/<action>.rb`, inheriting the app's base `Action` — **use the controller's plural name for `<controller>`** (`app/actions/books/show.rb`, not `app/actions/book/show.rb`); see the directory-naming note in §1. There's no filter inheritance to manage (`before_action ..., only: [...]`) — each class only includes what it needs. (The snippet below is quoted as-shipped from the reference migration, which used the singular `user/` — don't copy that part; see §1.)
```ruby
class Show < OrcidPrinceton::Action
  include Deps['repos.user_repo',
               alternative_view: 'views.errors.forbidden',
               valid_view: 'views.user.show']
  before :require_authentication

  params do
    required(:id).value(:string)
  end

  def handle(request, response)
    user_id = request.params[:id].split('.').first.to_i
    if response[:current_user].id == user_id
      response[:user] = user_repo.get(user_id)
      response.render(valid_view, format: response.format)
    else
      response.render(alternative_view)
    end
  end
end
```
Key differences from a Rails controller action:
- **`include Deps[...]`** (dry-system container) makes every collaborator explicit instead of calling `User.find` / a global constant directly.
- **`params do ... end`** is a built-in `dry-schema` validation, replacing Rails strong params. Declaring the schema alone does *not* reject a bad request by itself — see §16 for the one-line hook that actually makes it bite, and for how to decide which fields to mark `required` when the Rails app being ported had no model-level presence validations to copy.
- **One class per action** means what used to be `before_action :set_user, only: [:show]` is just... the body of the one `handle` method that needs it.
- **`response.render(view, format:)`** is explicit — this is how one action serves multiple formats (§6).

**That explicit `response.render` call is only needed when branching formats or otherwise overriding which view runs.** For the ordinary case — one action, one paired view, found by naming convention (`Actions::Books::Show` → `Views::Books::Show`) — just set exposures with `response[:key] = value` and leave `handle` at that; Hanami renders the paired view automatically once `handle` returns, as long as the response body is still empty. Don't write `response.render` out of habit everywhere the orcid example above shows it; it's doing real work only in the dual-format case.

A plain `expose :key` with no block defaults to `nil` if the action never sets that exposure — it's `input.fetch(name) { nil }` under the hood, not a required argument. And `expose(:key) { ... }` with a block that takes no parameters *always* runs that block, ignoring whatever the action passed for `:key` — useful for a view that needs a value with no real-world equivalent (see §7's blank-new-record pattern).

`response.redirect_to` halts the request before the auto-render check ever runs, so it's safe to call from an action whose name still has a paired view sitting around unused (e.g. a `destroy` action some generator also scaffolded a view for) — it will never accidentally render.

**`Hanami::Action` instances are frozen after construction** — a `before` hook can't do `@current_user = ...`; it has no instance state of its own to mutate. Use the mutable `Response` for anything a later hook or `handle` needs to read back (`response[:current_user] = ...`), never an ivar. If a view needs that same value, don't rely on `response[:current_user]` for it either — have the view's own `expose` block recompute it independently (see §7); treat the response-stashed value as private state for the action's own hooks (e.g. `require_authentication`'s redirect decision), not a channel to the view.

**Auto-render doesn't forward `response.format`.** The default post-`handle` render (used whenever `handle` doesn't call `response.render` itself) renders the paired view at whatever format Hanami inferred from the request — it does not read back a format an action set during `handle`. An action serving more than one format (§6) must keep its explicit `response.render(view, format: response.format)` call; don't assume switching that action over to the exposure-based pattern used everywhere else lets you drop it.

Shared behavior (auth checks, current_user, version info) lives on the app-wide base `Action`, used via `before`:
```ruby
class Action < Hanami::Action
  include Dry::Monads[:result]
  include Deps['repos.user_repo']

  before :current_user
  before :code_version

  def current_user(request, response)
    if warden_session(request)
      response[:current_user] = user_repo.find_by_uid(warden_session(request).user)
    end
  end

  def require_authentication(request, response)
    response.redirect_to '/auth/entra_id' unless warden_session(request)&.user
  end

  def require_admin(_request, response)
    unless response[:current_user]&.admin?
      response.flash[:notice] = 'You are not authorized'
      response.redirect_to routes.path(:root)
    end
  end

  def warden_session(request) = request.env['warden']
end
```

---

## 4. Authentication: Devise/OmniAuth → Warden + OmniAuth by hand

Hanami has no Devise equivalent. The migration wired **Warden** (the middleware Devise itself sits on) plus OmniAuth as plain Rack middleware, with zero controller-level DSL:
```ruby
# config/app.rb
config.middleware.use Warden::Manager
config.middleware.use OmniAuth::Builder do
  provider :orcid, Hanami.app.settings.orcid_client_id, Hanami.app.settings.orcid_client_secret,
           callback_path: Hanami.app.router.path(:orcid_callback)
  provider :entra_id, client_id: Hanami.app.settings.entra_client_id,
                      client_secret: Hanami.app.settings.entra_client_secret,
                      tenant_id: Hanami.app.settings.entra_tenant_id
end
```
The OmniAuth callback action loads/creates the user via an **operation** (§12), sets the Warden session, and redirects:
```ruby
class CreateEntra < OrcidPrinceton::Action
  include Deps['repos.user_repo']

  def handle(request, response)
    auth_hash = request.env['omniauth.auth']
    return notify_missing_hash(response) if auth_hash.nil?
    authenticate_entra_user(auth_hash, request, response)
  end

  private

  def authenticate_entra_user(auth_hash, request, response)
    user = user_repo.from_entra_id(auth_hash)
    user.nil? ? handle_error(response) : handle_user(user, request, response)
  rescue StandardError => e
    Honeybadger.notify(e, context: { auth_hash: auth_hash.to_h })
    handle_error(response)
  end

  def handle_user(user, request, response)
    warden_session(request).set_user user.uid
    response.flash[:notice] = 'You were successfully authenticated'
    response.redirect_to request.session[:login_redirect_url] || routes.path(:root)
  end
end
```
Logout is direct, no Devise `destroy_user_session`:
```ruby
class Destroy < OrcidPrinceton::Action
  def handle(request, response)
    warden_session(request)&.logout(:default) if warden_session(request)&.user
    response.redirect_to routes.path(:root)
  end
end
```
"Login" is often just a link to the OmniAuth middleware path (`/auth/entra_id`) — you may not need a `session/new` action at all if there's no local login form, only SSO.

**The Login link needs a real CSRF token, or it will always be denied.** OmniAuth 2.x's request phase (`/auth/:provider`) is guarded by `OmniAuth::AuthenticityTokenProtection` — a `rack-protection`-based check enabled by default, independent of anything Rails-specific, and independent of `OmniAuth.config.allowed_request_methods` (which separately defaults to `%i[post]`, so the link/form must POST in the first place). A real Rails app satisfies this invisibly: its `link_to ..., method: :post` / `button_to` goes through Rails' own `csrf_meta_tags` (a page-wide `<meta name="csrf-token">`) + rails-ujs, which reads that meta tag and attaches the token as a hidden field to every form it generates — plus the `omniauth-rails_csrf_protection` gem (installed in virtually every modern Rails+OmniAuth app) specifically for the OmniAuth request-phase link. Porting the link literally — a bare `<a href="/auth/entra_id" data-method="post">`, resubmitted as a plain POST by whatever rails-ujs-equivalent click handler you built (Hanami has no rails-ujs of its own either; a `data-method` link needs one, same as any other Rails-style non-GET link ported this way) — carries **no token at all**, and is unconditionally denied with `OmniAuth::AuthenticityError`, every single time, regardless of credentials. This isn't a config mistake to debug around; it's a layer the port is missing and has to add by hand.

Reproduce the same meta-tag-plus-rails-ujs shape, not a token baked into one specific link's href — a per-link query-string token works for OmniAuth's own check (it also accepts per-form tokens), but it's a dead end the moment any other `data-method` link on the site needs the same protection, and it's the one part of the URL a referrer header or browser history would otherwise leak. One global, page-wide token instead:
```ruby
# app/views/helpers.rb — mixed into both the view Context (for bare
# template calls) and the base View (for exposures, which need `session`
# passed explicitly — see below)
def omniauth_authenticity_token(path = nil, verb: :post, session: self.session)
  # `path: nil` (the default) builds a *global* token, good for any
  # path/verb on the session — the same single token real Rails embeds
  # once per page. Pass `path`/`verb` explicitly only if you want a
  # token scoped to one specific form instead.
  #
  # NOT `OmniAuth::AuthenticityTokenProtection.token(...)` — that inherited
  # class method calls `new(nil)`, and AuthenticityTokenProtection's own
  # `#initialize(options = {})` treats that lone positional arg as
  # `options`, not `app`; `super(nil, nil)` then crashes merging `nil`
  # into the default options. Call the plain Rack::Protection class
  # instead — same `key`/`authenticity_param` defaults, so the token
  # is accepted either way.
  Rack::Protection::AuthenticityToken.token(session, path:, method: verb)
end
```
```erb
<%# layout <head> — rendered once per page, same as Rails' csrf_meta_tags %>
<meta name="csrf-token" content="<%= omniauth_authenticity_token %>">
```
```erb
<%# the Login link itself needs nothing special now — just a normal
    data-method link, same as any other %>
<a href="/auth/entra_id" data-method="post">Login</a>
```
```js
// the data-method click handler (rails-ujs stand-in), building the
// resubmitted form — attach the meta tag's token the same way rails-ujs does
const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
if (csrfToken) {
  const tokenInput = document.createElement("input");
  tokenInput.type = "hidden";
  tokenInput.name = "authenticity_token";
  tokenInput.value = csrfToken;
  form.appendChild(tokenInput);
}
```
`session` here is whatever your view `Context` already exposes (`Hanami::Extensions::View::Context#session` reads `request.session` — see §15) — but a `Hanami::View` exposure block's `self` is the View instance, not the Context, and `Views::Helpers` is mixed into `Hanami::View::Scope` (for templates), not `Context`, so an exposure can't resolve a bare `session` call the way a template can. Pass it explicitly from the exposure instead (`omniauth_authenticity_token(session: context.session)`), which is exactly why the helper above takes `session:` as a keyword with a `self.session`-calling default rather than always resolving it implicitly. The token itself is per-session, so it only needs computing once per page render, not threaded through every action.

**Don't reuse Hanami's own CSRF token for this — it's a different, incompatible format, not just a different name.** It's tempting to skip the `omniauth_authenticity_token` helper above and point `OmniAuth::AuthenticityTokenProtection.new(key: :_csrf_token)` straight at Hanami's own CSRF session key (`Hanami::Action::CSRFProtection::CSRF_TOKEN`, also `:_csrf_token`) — same key name, and it's exactly what a Rails source app may do too (`OmniAuth.config.request_validation_phase = OmniAuth::AuthenticityTokenProtection.new(key: :_csrf_token)`, pointing it at Rails' own `session[:_csrf_token]`). **This works for Rails and silently can't ever work for Hanami.** `OmniAuth::AuthenticityTokenProtection` is `Rack::Protection::AuthenticityToken` underneath: it expects the session-stored token to be base64 bytes, which it masks and XORs per request (`SecureRandom.base64(32)`, Rails' own format). Hanami's CSRF token is a plain, unmasked `SecureRandom.hex(32)` string. Feeding a hex string through `Base64.urlsafe_decode64` doesn't raise, but it decodes to the wrong byte length for either `Rack::Protection::AuthenticityToken`'s masked- or unmasked-token case — so `valid_token?` returns `false` for *every* value you could ever submit, not just malformed ones. The symptom is identical to the missing-token case above (`OmniAuth::AuthenticityError`, "Attack prevented by OmniAuth::AuthenticityTokenProtection"), which is exactly what makes it easy to mistake for "I just forgot to wire the token through" and go looking for a markup/JS bug that isn't there. If you hit this, don't debug the form/JS further — confirm it directly with a throwaway `Rack::Test` POST (bypasses the browser entirely, isolating the server-side check), and if it's still rejected with a plausible-looking matching token, the key points at the wrong *kind* of token, not a missing one.

Two ways out, in order of preference:
- **Use the `omniauth_authenticity_token` helper above**, which calls `Rack::Protection::AuthenticityToken.token(...)` itself — it manages its own correctly-formatted session value under whatever `key:` you give it (default `:csrf`), so it's safe to point `request_validation_phase` at that *same* key, or just leave `request_validation_phase` at its default (which already matches). This keeps the CSRF check live.
- **If wiring that up isn't worth it for this app, disable the check instead of fighting the format mismatch**: `OmniAuth.config.request_validation_phase = false` (a hook set to `false`/`nil` is skipped — see `OmniAuth::Strategy#run_hook`). This doesn't reopen the CVE the check exists for (CVE-2015-9284, a GET-based attack): the actual mitigation for that is `allowed_request_methods` defaulting to `%i[post]`, already covered above and unaffected by this setting. What you give up is the second, defense-in-depth layer (a same-site CSRF token on top of "must be POST") — a reasonable trade for an internal/SSO-only login link, less so for a public-facing one.

**Once the request-phase CSRF check is resolved (either way above), a *different*, later failure can appear — and only in some browsers.** With real provider credentials configured, `request_phase` doesn't render anything itself; it 302s the POST straight to the provider (e.g. omniauth-entra-id's `request_phase` redirects to `https://login.microsoftonline.com/<tenant>/oauth2/v2.0/authorize`). Hanami's default CSP ships `form_action: "'self'"` (§18 covers the sibling `script_src 'unsafe-eval'` case). Chrome enforces `form-action` across a form submission's *entire redirect chain*, not just the initial target — so it blocks this 302 to the external provider, even though the form's own action (`/auth/:provider`) is same-origin and passes fine on its own. Firefox does not enforce this (confirmed by reproducing the full flow, redirect included, in headless Firefox via Selenium with zero violations) — **this means the default `js: true` system-spec suite (headless Firefox) cannot catch this**, only a real Chrome session will show it, as `Sending form data to '<same-origin url>' violates ... "form-action 'self'"` in the console (the blocked-URI Chrome reports is the form's own action, not the external redirect target it's actually enforcing against — don't be misled into thinking the same-origin URL itself is somehow not matching `'self'`). Fix it by allowlisting the specific external provider origin, not by relaxing `form-action` generally — it's the only non-`'self'` destination a form on the app can ever legitimately reach:
```ruby
config.actions.content_security_policy[:form_action] += " https://login.microsoftonline.com"
```

**Give OmniAuth's own failure redirect somewhere to land.** Any strategy failure — this CSRF denial, a rejected real login, a provider timeout — funnels through `OmniAuth.config.on_failure`, whose default (`OmniAuth::FailureEndpoint`) redirects to `/auth/failure`. A bare `hanami new` app has no route there, so with nothing else in the picture that 302 just 404s. Add one:
```ruby
# config/routes.rb
get "/auth/failure", to: "omniauth_callbacks.failure"
```
```ruby
# app/actions/omniauth_callbacks/failure.rb
class Failure < YourApp::Action
  def handle(request, response)
    response.flash[:notice] = "Could not authenticate you: \"#{request.params[:message]}\"."
    response.redirect_to("/")
  end
end
```
Worth knowing while debugging this class of issue: `OmniAuth::FailureEndpoint` only redirects to `/auth/failure` when `ENV['RACK_ENV']` is *not* `"development"` — otherwise it re-raises the original error as a raw crash instead (`raise_out!`). A plain in-process request spec (`Rack::Test` calling the Rack app directly, `RACK_ENV` left unset) exercises the graceful redirect; an actual spawned server — `rackup`/`puma`, including a JS-capable Capybara driver's own embedded server — defaults `RACK_ENV` to `"development"` and will hit the raw-crash path instead for the exact same failure. **Test the real click through a `js: true` system spec, not only a request spec** — the failure mode (a 404 vs. a raw 500) depends entirely on which kind of process is serving the request, not on anything the port did differently, so a request-spec-only pass can hide this.

**Mistake to skip, not repeat**: an early cut of this migration put the `current_user` lookup in the View `Context` class, keyed off a value stashed in the session, and re-looked-it-up from the repo on every template render. That was wrong — it means the view layer talks to the database. The fix: do the lookup exactly once, in a `before :current_user` hook on the base `Action`, and hand the already-loaded struct to the view via `expose`/`response[:current_user]`. Do it this way from the start.

**Supporting two auth backends at once** (e.g. legacy CAS during a transition to SSO/OIDC): don't branch inside one method. Give each backend its own operation subclass overriding just the attribute-extraction step (see §12's `UserFromEntraAttributes < UserFromAttributes`), and wire both providers into the same OmniAuth middleware block above.

Test support: `Warden::Test::Helpers`/`Mock` in `spec/support/warden.rb` gives you `login_as user.uid` in specs, replacing Devise's `sign_in` test helper.

---

## 5. Authorization: rolify/CanCan/Pundit → two relations + a struct boolean + a guard hook

No role/authorization gem needed. Two plain relations (a `roles` table and a `users_roles` join table, §2) plus one struct method:
```ruby
def admin? = (@admin ||= roles.any? { |role| role.name == 'admin' })
```
plus one reusable `before` hook on the base Action (shown in §3) used as:
```ruby
before :require_authentication
before :require_admin
```
That's the entire authorization system for a binary admin/non-admin app. If you need more roles than "admin", extend the struct method and the relation query, not a new gem.

Rake tasks manage grants, ported near-verbatim from Rails (same task names, same `desc` strings — only the bodies change from AR calls to repo calls):
```ruby
task create_admin_users: :environment do
  OrcidPrinceton::Repos::UserRepo.new.create_default_users
end

task reset_default: :environment do
  users = OrcidPrinceton::Repos::UserRepo.new
  users.delete_all_roles
  users.create_default_users
end
```
Make `make_admin`/grant logic idempotent from the start (check `return user if user.admin?` before granting) — the reference migration had to fix this in a follow-up PR after shipping a version that re-added the role on every run.

---

## 6. JSON rendering: keep jbuilder, wire it through Tilt

Don't rewrite `.json.jbuilder` templates — register jbuilder as a Tilt engine for Hanami's `:json` format and reuse them as-is:
```ruby
# app/view.rb
require 'tilt/jbuilder'
Tilt.register Tilt[:jbuilder], :json

class View < Hanami::View
  # Disables layout when rendering with format: :json
  def call(format: :html, **options)
    format == :json ? super(**options, format:, layout: nil) : super
  end
end
```
```ruby
# app/templates/user/show.json.jbuilder — identical to the Rails source file
json.extract! user, :id, :uid, :provider, :orcid, :given_name, :family_name, :display_name, :created_at, :updated_at
json.url user_url(user, format: :json)
```
One action serves both formats by declaring accepted formats and sniffing the requested one:
```ruby
config.formats.accept :html, :json
before :set_format_for_json_extension

def handle(request, response)
  response[:user] = user_repo.get(user_id)
  response.render(valid_view, format: response.format)
end

private

def set_format_for_json_extension(request, response)
  response.format = :json if request.params[:id].to_s.end_with?('.json')
end
```
and the route just adds a second path to the same action:
```ruby
get '/users/:id', to: 'user.show', as: :user
get '/users/:id.json', to: 'user.show', as: :user_json
```

**If the original `.json.jbuilder` templates aren't actually available to port** (lost before the migration started, never committed anywhere reachable, or you're adding a JSON format the Rails app never had), don't try to reconstruct their exact shape from guesswork — that's a product decision (what fields, what nesting) nobody but the user can make, so ask rather than invent one. A reasonable option to offer: skip jbuilder/Tilt entirely and serialize the model's own struct straight to JSON. This is simpler than the jbuilder route, not a lesser substitute — reach for it by default when there's no original template shape to match, HTML/plain-text rendering, not JSON, is a port's primary focus:
```ruby
# app/actions/users/show.rb
class Show < Bookshelf::Action
  include Deps['repos.user_repo']

  config.formats.register(:json, 'application/json')
  config.formats.accept :html, :json

  def handle(request, response)
    return unless response.format == :json

    response.body = user_repo.get(request.params[:id]).to_h.to_json
  end
end
```
This bypasses the view/template layer completely for the JSON branch — there's no JSON template to pair it with, so the action fetches and serializes directly, even on an action whose HTML path otherwise leaves data-fetching to the View (§7). Add the repo dependency to the action specifically for this, even if the View already holds its own copy for the HTML render.

`Dry::Struct#to_h` (aliased `#to_hash`) already recurses through combined associations — a struct loaded via `repo.combine(:series)` serializes its nested `series` as a nested hash, not a raw struct object, and an array of combined records serializes as an array of hashes, so `records.map(&:to_h).to_json` / `record.to_h.to_json` just works with no manual hash-building. Verify there's no accidental cycle before trusting this on a bidirectional association (e.g. a `paper.series` combined with its own `papers`) — in practice ROM's `combine` only nests one level per query, so a paper's nested `series` won't itself carry a `papers` array back, but confirm this for real (a throwaway script or spec dumping the actual `to_h` output) rather than assuming, since an unexpected cycle here would blow the stack via `#to_json`.

**Prefer standard `Accept`-header content negotiation over the extension-based `.json`-in-the-URL trick shown above, unless you specifically need to match a legacy URL scheme.** `config.formats.accept :html, :json` alone is enough — Hanami negotiates the response format from the request's `Accept` header automatically, and does so *before* any `before` hook or `handle` runs (confirmed by reading `Hanami::Action#call` in the gem source: the response's initial content type is computed from `request.accept_header?` ahead of `_run_before_callbacks`/`handle`). This means a plain `response.format == :json` check in `handle` is sufficient; no `set_format_for_json_extension`-style hook, no second route, no `:id.json` string-parsing needed. The extension-in-path approach above (and the `.rdf` pattern in the Login-link material and §16's examples) is only necessary when the Rails app being ported actually used `get '/users/:id.json'`-style routes and you need to preserve those exact URLs — for a fresh JSON endpoint, Accept-header negotiation is less code and more RESTful.

---

## 7. Views/templates: ERB stays, the "View" class becomes a presenter

Templates keep their `.html.erb` syntax essentially verbatim — copy Rails partials into `app/templates/**` with minimal changes (shared header/footer/layout chrome is close to copy-paste), under the same plural resource directory as the paired action/view (§1). What changes is how data reaches the template:
```ruby
class Show < OrcidPrinceton::View
  expose :user

  expose :orcid_url do |user|
    Hanami.app.settings.orcid_sandbox ? "https://sandbox.orcid.org/#{user.orcid}" : "https://orcid.org/#{user.orcid}"
  end

  expose :display_name do |user|
    user.admin? ? "#{user.display_name} (Administrator)" : user.display_name
  end
end
```
This is a direct replacement for a Rails helper method (`UsersHelper#display_name_for`) — the logic moves from a shared helper module into an `expose` block scoped to the one view that needs it. Use `expose :name, layout: true` for anything the shared layout itself needs (current_user, flash, nav state).

**Prefer having the View fetch its own display data, rather than the action fetching it and handing it over.** A View class can `include Deps['repos.user_repo']` exactly like an action or operation can, and read straight off a repo inside its own `expose` block:
```ruby
class Show < OrcidPrinceton::View
  include Deps['repos.user_repo']

  expose(:user) { |id:| user_repo.get(id) }
end
```
This keeps the action's job narrow — params validation, auth, calling operations/repos for anything that *writes* or can fail, then redirect/render — and keeps read-side display data close to the template that actually renders it, instead of threaded through `response[:key] = ...` on the action's behalf. Reach for the action-sets-the-exposure style only where the action already has the value in hand as a side effect of something else it did (e.g. a newly-created record's id, needed for a redirect *and* a flash message).

`app/views/context.rb` (`Hanami::View::Context` subclass) is available for logic every template needs regardless of which View rendered it — but keep it to pure, side-effect-free helpers. Don't put repo/DB lookups there (see the `current_user` mistake in §4); prefer `expose` on the specific View class.

**`app/views/helpers.rb`'s `Helpers` module is mixed into `Hanami::View::Scope` (what a template's bare method calls resolve against), not into `Hanami::View::Context` and not into the `View` class itself.** A bare helper call works fine from inside a template (`<%= format_date(paper.creationdate) %>`) because the template renders through a `Scope`. The same call does **not** work from inside a View's own `expose` block — `self` there is the View instance, which has no `Helpers` methods, so `NoMethodError`. Two ways to fix it, pick based on whether the helper needs anything from the request:
- If the helper is pure (no `session`/`request` dependency), `include OrcidPrinceton::Views::Helpers` directly into the base `View` class — now it's callable from any `expose` block too, not just templates.
- If the helper needs request-scoped state (e.g. `session`), give it an explicit keyword parameter defaulting to the implicit call (`def some_helper(session: self.session)`) — this lets a template keep calling it bare (`session` resolves for free via `Scope`) while a View's `expose` block passes it explicitly (`some_helper(session: context.session)`), since the View itself can't resolve a bare `session` call the way `Scope` can.

**Rendering a partial only passes it the locals you explicitly give it — it does not inherit the parent template's other exposures.** `render "form", book: book` hands the `form` partial exactly `book`, nothing else; if the partial's own logic also needs `form_action`/`submit_label`/anything else the parent view exposed, every `render "form", ...` call site has to repeat those locals explicitly, even though the parent template already had them in scope. This is easy to miss until a partial used from several places (a `new.html.erb` and an `edit.html.erb` both rendering the same `_form` partial) breaks on exactly the call sites you didn't update.

**When extracting logic that's embedded directly in a template** (not just the data-fetching §7 already covers, but conditionals, computed values, string-building, and especially a dynamic-dispatch loop like `(1..5).each { |n| book.public_send(:"author#{n}") }`): move it into an `expose` block (if it's per-record and needs no parameters) or a `Helpers` method (if it's a pure, reusable computation — e.g. the `checked`/`selected` ternaries a hand-written form repeats). A dynamic-dispatch loop over several similarly-named fields is usually best replaced by an `expose` returning a plain array of hashes the template just iterates, rather than a template reaching for `public_send` on a struct directly.

`content_for`/`flash`/`routes`/`session`/`csrf_token` all come free on `Hanami::View::Context` — Rails' `content_for(:title) || "Default"` idiom ports completely unchanged, including the block form (`content_for :title do ... end`). Anything else a Rails view helper did (e.g. `dom_id`) is a one-line method on `app/views/helpers.rb`'s `Helpers` module, which Hanami mixes into the context automatically by naming convention (`<App>::Views::Helpers`) — no wiring required.

A Rails `new` form renders against `@book = Book.new` — an unsaved instance with every attribute `nil`. There's no Hanami equivalent: a repo-backed struct is immutable and only ever comes from a real row, so it can't represent "not persisted yet." Don't force this — give the `New` view's `expose` block a small stand-in with the same reader interface instead (a plain `Struct.new(:id, :title, :author).new(nil, nil, nil)` is enough if the partial only reads those three), per the no-args-block rule in §3. The partial can then tell new from persisted with something as simple as `book.id.nil?`, no `new_record?` method needed anywhere.

---

## 8. Rake tasks

Task namespaces, names, and `desc` strings port essentially unchanged. Only the bodies change — AR calls become repo/operation calls, and anything that can fail gets Success/Failure handling instead of relying on exceptions:
```ruby
# lib/tasks/people_soft.rake
namespace :people_soft do
  desc 'Saves a CSV report for PeopleSoft'
  task :report, [:filename] => [:environment] do |_, args|
    report = OrcidPrinceton::Operations::PeopleSoftReport.new
    case report.call(args[:filename])
    in Dry::Monads::Result::Success(path)
      puts "ORCID report was created at #{path}"
    in Dry::Monads::Result::Failure(error)
      puts "ERROR:  Could not generate ORCID Report: #{error}"
    end
  end
end
```
Put task files directly at `lib/tasks/*.rake`, same as Rails — not at `rakelib/*.rake` (plain Rake's own default convention). The reference migration tried `rakelib/` first and moved the files to `lib/tasks/` in an immediate follow-up commit once it was clear that's "the usual location" for this team's other apps. Skip that detour.

Require `hanami/setup` at the top of each rake file instead of relying on an automatic Rails-style environment load:
```ruby
require 'hanami/setup'
namespace :users do
  ...
end
```

---

## 9. Testing

- The Rails app's RSpec system specs (`spec/system/*_spec.rb`, Capybara/Selenium) port over with very little change — the assertions and user-flow steps stay the same; only factory/login helper calls change.
- New spec directories that don't exist in Rails, one per new architectural layer: `spec/repos`, `spec/structs`, `spec/operations` (in addition to `spec/actions`, `spec/views`, `spec/requests`, `spec/system`, which map fairly directly to Rails' controller/request/system specs).
- **rom-factory** replaces FactoryBot — syntax is deliberately similar:
  ```ruby
  Factory.define(:user) do |f|
    f.provider { 'cas' }
    f.given_name { FFaker::Name.first_name }
  end
  ```
- `Warden::Test::Helpers`/`Mock`, wired in `spec/support/warden.rb`, gives you `login_as user.uid` — the replacement for Devise's `sign_in` test helper.
- **Hanami/ROM gives you no free transactional test isolation.** Rails' "transactional fixtures are on by default" safety net does not exist here — wire `database_cleaner-sequel` explicitly against every ROM gateway/slice:
  ```ruby
  RSpec.configure do |config|
    config.before(:each, :db) { all_databases.each { |db| DatabaseCleaner[:sequel, db:].clean_with(:truncation, except: ['schema_migrations']) } }
    config.after(:each, :db)  { all_databases.each { |db| DatabaseCleaner[:sequel, db:].clean } }
  end
  ```
  Set this up when you scaffold the spec suite, not after specs start leaking state into each other.
- Headless-browser config (Firefox/Chrome via Selenium) and a retry shim for flaky JS specs are both worth setting up early — real-browser system tests are exactly as flaky in Hanami as they were in Rails:
  ```ruby
  RSpec.configure do |config|
    config.around(:each, :js) { |ex| ex.run_with_retry retry: 3 }
  end
  ```
- **Recommended workflow**: copy the Rails system-test files into the Hanami app's `spec/system/` near-verbatim, `pending` every example with a one-line note on what Hanami layer is missing (`pending 'We have a user show'`), then un-pend each one as its corresponding layer (struct → repo → operation → action → view) gets built. This gives you a literal, runnable checklist of migration progress instead of a vague sense of "mostly done."
- **An action needs no router or HTTP server to unit-test.** `SomeAction.new.call(params_hash)` runs it directly and hands back a real `Hanami::Action::Response` — session and flash both work (there's no real request, but the test harness supplies a usable fake one). Both route segments and form fields are plain string keys in that hash, same shape a real request would produce:
  ```ruby
  RSpec.describe Actions::Books::Update, :db do
    let(:book) { Repos::BookRepo.new.create(title: "old") }
    let(:params) { {"id" => book.id.to_s, "book" => {"title" => "new"}} }

    it "updates the book and redirects to its show page" do
      response = subject.call(params)
      expect(response).to be_redirect
    end
  end
  ```
  There's no Rails-style automatic param type-casting unless the action declares a `params do ... end` schema — an action reading `request.params[:id]` as a route segment gets the string `"3"`, not the integer `3`; coerce by hand (`.to_i`) if you haven't written a schema.
- **`hanami generate action` leaves behind more than the action.** It also updates `config/routes.rb` (worth checking — its guess at the URL is often wrong, e.g. singularizing a plural resource), and for most action names it scaffolds a matching view + template even when the action (like `destroy`) will never render one, and a spec stubbed with empty params (`let(:params) { Hash[] }`, `it "works"`). That stub isn't a harmless no-op to delete later: calling a `create`/`update` action with no params can still succeed — e.g. inserting a row with every column `nil` — and because the generated spec isn't tagged `:db`, `database_cleaner` never touches it, so that row leaks into every example that runs after it in the same process. Fix the params and add `:db` before trusting a green run that includes a freshly generated action.

---

## 10. Service objects vs. operations — where plain Ruby classes go

- If a Rails "service object" / PORO class **can fail** in a meaningful way (network call, missing data, validation) → `app/operations/*.rb`, subclassing the app's `Operation < Dry::Operation` base, returning `Success`/`Failure` (§12). Examples from the reference migration: a report generator, an external API health check, a token-validation workflow.
- If it **cannot fail** (reads local files/git metadata, pure computation, encryption helper) → `app/service/*.rb` (note: **singular** `service`, unlike the plural `operations`/`structs`/`repos`), a plain class with no Success/Failure wrapping:
  ```ruby
  # app/service/encryption_helper.rb
  class EncryptionHelper
    def encrypt(value) = ...
    def decrypt(value) = ...
  end
  ```
- A value object with no DB backing (a report row, a DTO) is a plain `Dry::Struct` in `app/structs/*.rb`, not `OrcidPrinceton::DB::Struct` (§2).

---

## 11. Deployment: Capistrano barely changes

`Capfile` and `config/deploy*.rb` port with almost no changes. The only Hanami-specific additions:
```ruby
namespace :hanami do
  desc 'Compile and install javascript dependencies'
  task :asset_compile do
    on roles(:app) do
      within release_path do
        execute 'yarn', 'install'
        execute 'bundle', 'exec hanami assets compile'
      end
    end
  end

  desc 'Update the administrators to match the current settings'
  task :create_admin_users do
    on roles(:app) do
      within release_path do
        execute 'bundle', 'exec rake users:create_admin_users'
      end
    end
  end
end

before 'deploy:publishing', 'hanami:asset_compile'
before 'deploy:publishing', 'hanami:create_admin_users'
```
`set :linked_dirs, %w[log public/assets node_modules]` — same linked-dirs pattern as Rails Capistrano setups, `node_modules` added because Hanami's esbuild-based asset pipeline needs it across releases. Load-balancer drain/rejoin tasks and server/role definitions are generic Capistrano and need no changes at all.

---

## 12. The operations/dry-monads idiom, in depth

This is the single biggest idiomatic habit to adopt. Anything in Rails that was "a model class method with ad hoc nil/exception handling" becomes a `Dry::Operation` subclass built from `step` calls, each returning `Success(value)` or `Failure(reason)`. `step` short-circuits the whole `call` to the first `Failure` — Ruby's version of railway-oriented programming, replacing scattered `if x.nil?` / `rescue` checks:
```ruby
class UserFromAttributes < OrcidPrinceton::Operation
  include Deps['repos.user_repo']

  def call(uid:, access_token:)
    user_attributes = step basic_user_attributes(uid:, access_token:)
    final_attributes = step add_ldap_attributes(uid:, combined_attributes: user_attributes, access_token:)
    user_attributes[:id].nil? ? step(create(final_attributes)) : step(update(final_attributes))
  end

  private

  def add_ldap_attributes(uid:, combined_attributes:, access_token:)
    return Success(combined_attributes) unless combined_attributes[:university_id].nil?

    ldap_attr = ldap_info(uid)
    ldap_attr.nil? ? Failure("Can not find the university id for #{uid}") : Success(merge_attributes(combined_attributes, ldap_attributes(ldap_attr)))
  end
end
```
Callers (actions, rake tasks) consume the result with pattern matching:
```ruby
case validate_user_tokens.call(user_id)
in Failure(error)
  response.flash[:notice] = error
in Success
  nil
end
```
**Model auth-backend or workflow variants as a subclass overriding one method, not as branches inside one big method:**
```ruby
class UserFromEntraAttributes < UserFromAttributes
  private

  # only the claim-shape parsing differs between CAS and Entra/OIDC — everything else
  # (fetch-or-create, LDAP enrichment, create/update) is inherited unchanged
  def attributes_from_token(access_token)
    { university_id: ..., email: access_token.extra.raw_info.email, ... }
  end
end
```
**When to extract an operation out of an action**: if an action's `handle` method is doing more than fetch params → call one collaborator → render/redirect, that's the signal. The reference migration's own history shows business logic starting out inline in an OmniAuth callback action and getting extracted into a standalone operation once it needed to be unit-tested and reused by a second auth backend.

Don't over-invest in getting monad pattern-matching style perfectly consistent (`if x.is_a? Success` vs. `case/in Success`) while you're first landing a feature — the reference migration used both styles at different points and only unified on `case/in` in a later cleanup pass once several operations existed and the idiom had settled. Ship working Success/Failure handling first; standardize the style once you have enough operations to see the pattern clearly.

**None of this is mandatory for every resource.** The orcid app's auth/report/token flows all had real failure modes to model, which is why this idiom runs through so much of that codebase. A plain CRUD resource backed by a Rails model with zero validations has no failure mode to model — its `create`/`update` actions calling the repo directly, with no operation in between, isn't a shortcut you'll need to pay down later, it's the honest port of "nothing here can fail." Reach for `Dry::Operation` when you hit Rails code that actually branches on success/failure (a save that can fail validation, an external API call, a conditional create-or-update) — not by default on every action.

---

## 13. CLI tooling: `hanami generate`, and what it doesn't scaffold for you

`hanami new app_name` takes `--skip-view`, `--skip-assets`, `--skip-db`, `--skip-mailer` flags. They're fine for porting one slice first (e.g. models only), but each one skips files you'll have to hand-create the moment you add that gem back in. Adding `hanami-view` to the Gemfile after a `--skip-view` generate, then running `hanami generate view book.index`, creates `app/views/books/index.rb` and its template — but it does **not** create the base scaffold those depend on (`app/view.rb`, `app/views/context.rb`, `app/views/helpers.rb`, `app/templates/layouts/app.html.erb`, `public/404.html`, `public/500.html`). The generated view class references `Bookshelf::View` as its superclass whether or not that constant exists yet; you'll get a `NameError` until you write it. Cheapest way to see exactly what's missing: scaffold a disposable app with the flag *omitted* (`hanami new tmp_app`) and diff its `app/`/`public/` against what you have — then delete the throwaway.

Once a base `Action`/`View`/`Repo` class exists for a resource, these generators fill in the rest fast and correctly — use them rather than hand-writing the boilerplate:
```
hanami generate migration create_books
hanami generate relation books
hanami generate repo book
hanami generate struct book
hanami generate view books.index
hanami generate action books.index
```
Two things to check after every `generate action`: it auto-edits `config/routes.rb`, and its path guess is naive (it'll add `get "/book", to: "book.index"` — singular — even for a resource you want plural `/books`; fix the path, and the singular directory it just created, by hand — see §1). And see §9 for the auto-generated spec stub, which is actively worth fixing rather than ignoring.

Run `hanami` CLI commands (`generate`, `db`, `console`, `routes`) from a directory that has no `Gemfile` of its own, or from inside the Hanami app itself with `bundle exec`. Running the bare `hanami` binstub from a sibling directory that has a *different* app's `Gemfile.lock` already activated (e.g. the original Rails app, mid-port, in the same shell) fails with `Gem::LoadError: You have already activated rake X, but your Gemfile requires rake Y` — that's Bundler's own conflict detection, not a Hanami problem, and `cd`-ing to a neutral directory (or the Hanami app root) before running the command fixes it.

---

## 14. Serving static files without `hanami-assets`

If you haven't brought in `hanami-assets` (the esbuild-based pipeline), files placed in `public/` are **not** served automatically — there's no `Rack::Static` mount by default. Add one in `config/app.rb`:
```ruby
module Bookshelf
  class App < Hanami::App
    config.middleware.use Rack::Static, urls: ["/application.css", "/404.html", "/500.html"], root: "public"
  end
end
```
`urls:` is an explicit allowlist of paths (or prefixes), not a glob — list what you actually ported rather than trying to serve the whole directory.

**Gotcha that will cost you time if you don't know about it up front:** while `config/routes.rb` defines no routes at all, Hanami serves a catch-all welcome page — any path, including `/application.css`, returns `200 OK` with a generic "Hanami" HTML page, regardless of what middleware you've configured. This is `Hanami::Web::Welcome`, and it sits ahead of everything else in the middleware stack (`hanami middleware` will show it first) specifically so a brand-new app has *something* to show at `/`. It stops intercepting the moment you add a single real route. Until then, a `200` response proves nothing — don't take it as evidence that `Rack::Static` (or any other middleware you just added) is actually working; verify static files for real only after real routes exist, e.g. via a request spec hitting the path directly.

---

## 15. Sessions and flash — not automatic

Even a full `hanami new` (no skip flags) does not enable sessions. Rails' `notice`-after-redirect pattern needs `response.flash` on the way out and `request.flash` on the way back in, and both raise `Hanami::Action::MissingSessionError` until you turn sessions on explicitly in `config/app.rb`:
```ruby
config.actions.sessions = :cookie, {secret: Hanami.app.settings.session_secret}
```
This one-line change is also what makes `Hanami::Action::Session` get mixed into every action automatically (see `extend_behavior` in Hanami's `SliceConfiguredAction`) — you don't `include` it yourself.

The secret has a hard minimum length enforced by `Rack::Session::Cookie`'s encryptor, and the failure mode is a boot-time crash, not a warning:
```
ArgumentError: invalid secret: 51, must be >=64
```
64+ random bytes, defined as an app `setting` (Rails' equivalent is `secret_key_base`):
```ruby
# config/settings.rb
setting :session_secret, default: "<64+ byte dev-only string>", constructor: Types::String
```
A long, boring, committed dev default is fine for a toy/demo app (same spirit as a committed `DATABASE_URL` for sqlite) — override via the `SESSION_SECRET` env var for anything that leaves your laptop.

---

## 16. `params do ... end` — declaring a schema doesn't enforce it

`include Validatable if defined?(Validatable)` is auto-mixed into `Hanami::Action` the moment `dry-validation` is on the Gemfile (already true for any app generated with `hanami new`, no extra gem needed). Writing `params do ... end` in an action builds a real `Dry::Validation::Contract` and makes `request.params` run through it — `request.params[:id]` comes back as an actual coerced `Integer`, `request.params.errors`/`#valid?`/`#error_messages` all work — but **nothing rejects the request automatically just because the contract fails.** An action with an invalid `params do` schema and no other guard will happily run `handle` anyway, with `request.params[:some_required_field]` simply absent. Rails' strong params (`params.require(:book).permit(...)`) raises on its own; `dry-validation` here does not — you have to wire the check yourself.

Do it once, on the app-wide base `Action`, not per-action:
```ruby
class Action < Bookshelf::Action
  before :current_user
  before :reject_invalid_params

  def reject_invalid_params(request, response)
    return if request.params.valid?

    halt 422, request.params.error_messages.join(", ")
  end
end
```
This is safe to call unconditionally: `halt` works correctly from inside a `before` hook (it short-circuits the same `catch :halt` block that wraps both the before-chain and `handle`), and an action with no `params do` block at all gets a contract-free `Params` object whose `errors` is always empty — `valid?` is always `true` — so the hook is a complete no-op for those. Every action gets validation enforcement for free the moment it declares a schema; none has to opt in individually.

**Deciding which fields are `required`: don't guess, and don't assume "the DB column" or "the Rails model" tells you.** A Rails app ported here frequently has zero `NOT NULL` business columns and zero `validates :presence` declarations — nothing in the source to mechanically copy. Check both before deciding:
- Read every migration for real `NOT NULL` constraints on non-timestamp columns.
- Read the model for `validates ... presence: true`.

If neither exists, "which fields are required" is a genuine product decision, not a technical one — ask the user rather than picking an arbitrary rule. A reasonable default to propose, if asked to recommend one: require only the field(s) that give a record its *identity* (the field a human would call "the name of this thing" — a handle, a title, a name), leave everything else optional/`.maybe(:type)` matching current DB nullability. But confirm it; don't ship a guess silently.

**Whatever you land on, reconcile it against the existing test suite before shipping it — tests encode real, already-depended-on behavior that a presence-validation guess can silently break.** Grep specs for the resource before finalizing which fields are required: a spec that already creates a record while omitting a field you were about to mark `required(...)` is a stronger signal than any rule of thumb, and wins. (This surfaced for real porting Papers: a proposed rule would have required `series_id`, but an existing, already-passing spec created series-less papers by design — `series_id` stayed optional.)

**Update actions are a separate case from Create — don't re-require Create's identity fields on every PATCH.** If the existing spec suite only ever submits the one field being changed (`{"book" => {"title" => "Renamed"}}`, no `:author`), that's a true partial update — the contract should require only `:id` (plus the wrapper hash's bare presence), with every nested field `optional`, never re-requiring whatever Create required:
```ruby
# Create
params do
  required(:book).hash do
    required(:title).filled(:string)
    optional(:author).maybe(:string)
  end
end

# Update — same fields, but nothing besides :id is required
params do
  required(:id).filled(:integer)
  required(:book).hash do
    optional(:title).maybe(:string)
    optional(:author).maybe(:string)
  end
end
```

**Coercion gotchas worth knowing before they surprise you** (verified by reading `dry-types`/`dry-schema` source directly, not assumed):
- `.maybe(:type)` means "`nil` or `type`" — and `Dry::Types::Coercions::Params` treats an **empty string the same as `nil`**, so every blank optional field — including a `.maybe(:string)` one — comes back as `nil`, never `""`. Grep the existing spec suite for `eq("")` assertions on an optional field before relying on this; if none exist (the usual case — Rails controllers rarely distinguish blank-string from nil either), it's a safe, free behavior improvement, not a regression.
- `.maybe(:bool)` accepts the same string set Rails' own checkbox convention produces (`"true"`/`"false"`, plus `"1"`/`"0"`/`"on"`/`"yes"` etc. — see `dry-types`' `TRUE_VALUES`/`FALSE_VALUES`) — no need to keep a hand-rolled `attributes[:flag] == "true"` coercion in the action body once the schema declares the field `:bool`.
- A non-integer value against `.filled(:integer)` (a route `:id`, a `:foreign_key_id`) raises a clean validation error — surfaced as a 422 through the hook above — instead of either crashing deep in a repo query or silently miscoercing. This replaces any hand-written `request.params[:id].to_i` the action used to do, which would have silently turned a garbage id into `0` rather than reporting the bad input.
- Once a schema is in place, delete the manual coercion code it replaces (`.to_i`, `== "true"`) — leaving both is dead, confusing duplication, not defense in depth.

**Test it like any other behavior change**, not just by eyeballing the contract: add a spec per resource asserting a request missing a required field gets a 422 and creates nothing, and a spec asserting a non-integer `:id`/foreign-key gets a 422 instead of whatever used to happen (a crash, or a silent `0`). A quick throwaway spec exercising the handful of edge cases (missing required field, bad `:id` type, a legitimate partial update still working) before writing the permanent ones is a fast way to catch a wrong `required`/`optional` call before it's load-bearing.

---

## 17. Form helpers (`Hanami::Helpers::FormHelper`) instead of hand-written HTML

Don't hand-write `<form>`/`<label>`/`<input>`/`<textarea>`/`<select>` markup for a ported Rails `simple_form_for`/`form_with` view. `Hanami::Helpers::FormHelper` — `form_for` plus its `FormBuilder` (`label`, `text_field`, `text_area`, `check_box`, `select`, `submit`) — is already mixed into every template's `Scope` (same `StandardHelpers` mixin that brings in the rest of `Hanami::Helpers`), so there's no new gem or config to add:
```erb
<%= form_for "book", form_action, method: form_method do |f| %>
  <%= f.label "title" %>
  <%= f.text_field "title" %>

  <%= f.label "suppress" %>
  <%= f.check_box "suppress", checked_value: "true", unchecked_value: "false" %>

  <%= f.label "series_id" %>
  <%= f.select "series_id" do |s| %>
    <% all_series.each { |series| s.option series.id, series.name } %>
  <% end %>

  <%= f.submit submit_label %>
<% end %>
```
What this buys you over hand-written markup:
- `form_for(base_name, url, method:)` builds the hidden `_method`-override field itself whenever `method:` isn't GET/POST — delete the manual `<% if persisted? %><input type="hidden" name="_method" value="patch"><% end %>` your port would otherwise carry over, and replace a `persisted?` exposure with a plain `form_method` ("post"/"patch") one feeding `form_for` directly.
- `check_box` auto-sets `checked="checked"` and `select` auto-sets `selected="selected"` on the matching `<option>`, both by resolving the field's current value the same way `text_field` does (see `Values#dig`, below) — delete any hand-rolled `checked`/`selected` ternary helper once every call site is converted.
- Field values pre-fill automatically off either the current request params or the locals passed to the template — Rails' "the form just shows the current record's values" behavior, for free.

**The field name you pass to `f.text_field`/etc. must NOT repeat the `base_name` you gave `form_for`.** `form_for("book", ...)` already prefixes every field internally — `f.text_field("title")` renders `name="book[title]"` / `id="book-title"`. Writing `f.text_field("book.title")` (an easy mistake if you're pattern-matching on `form_for`'s own doc examples, which show the *field* name as a bare attribute, not the doubled form seen here) double-prefixes everything: `name="book[book][title]"`, `id="book-book-title"`. This is caught immediately by any spec asserting on the rendered `name=`/`id=` attribute — if you see a doubled segment like that, this is the cause.

**`FormBuilder` resolves a field's current value via `Hanami::Helpers::FormHelper::Values#dig`**, which looks the dotted field name up against either the request params or the template's own locals, calling `public_send` on a struct automatically. This means a per-record struct's fields (`paper.author1first`, `paper.title`, ...) are available to the builder with no manual wiring — if your port had built an `expose`d array of hashes specifically to avoid a template calling `public_send` with an interpolated method name (the dynamic-dispatch pattern called out in §7), revisit whether it's still needed once the form itself is converted to `form_for`; the builder may already do that resolution for you.

**`check_box`'s default checked/unchecked values are `"1"`/`"0"`, not `"true"`/`"false"`.** If the action on the other end does its own string-equality coercion (`attributes[:suppress] = params[:suppress] == "true"`, a common carryover from a Rails checkbox convention — or better, a `.maybe(:bool)` field in a `params do` schema per §16, which already accepts both conventions), pass `checked_value: "true", unchecked_value: "false"` explicitly to match, rather than silently changing what gets submitted.

**A generated `id` attribute uses dashes (`book-title`), not the underscores a hand-written Rails-style id convention might have used (`book_title`).** Before converting, check whether anything depends on the old scheme — CSS selectors, JS `document.getElementById`, or specs that locate fields by id rather than by label text (`find("#book_title")` vs. the more common, more resilient `fill_in "Title"`) — and update those call sites if so. Capybara's own `fill_in`/`check`/`select` matchers resolve by label text by default, so a spec suite written that way needs no changes at all.

---

## 18. `hanami-assets`: wiring up a real JS component library (Vue/lux-design-system)

§14's plain `Rack::Static` mount is enough for a hand-written CSS file and a hand-written vanilla-JS click handler. It is **not** enough once the Rails source loaded a real client-side component library (Vue, React, a design system like `lux-design-system`) — don't reach for CDN `<script>` tags as a shortcut there, even though it looks like the fastest port of a Rails `application.js` that itself just did `createApp().use(Lux.default).mount('#app')` via import-maps or Sprockets. CDN globals (`vue.global.prod.js`, a library's `.iife.js` build) are a real trap: they produce no error, no console warning, and silently fail to render — in one case wiping the mount target's real server-rendered content down to empty instead, which only showed up as *flaky* system-spec failures (a race between Capybara's assertion and the async, failed mount), not a reliable one. If you hit that symptom — a Vue-mounted region sometimes empty, sometimes not, no error anywhere — stop trying to patch the CDN approach and switch to a real `hanami-assets` pipeline instead. It's less total work than debugging an approach that's fighting the library's actual build-variant requirements.

**The fix is to bring in the real asset pipeline and follow the library's own reference app's pipeline exactly, not just the one mount-call line.** Concretely, for a Vue + `lux-design-system` case:

1. **Ruby side**: add `gem "hanami-assets", "~> 3.0.0"` to the `Gemfile`. The `hanami` gem's own `Hanami::Providers::Assets` auto-registers the moment `app/assets/` exists and `Hanami.bundled?("hanami-assets")` is true — no explicit provider wiring needed.
2. **npm side**: a `package.json` (`"type": "module"` — avoids an esbuild warning on every compile) with the actual library as a `dependency` (`vue`, `lux-design-system`) and `hanami-assets`/`esbuild` as `devDependencies`. `npm install` may block `esbuild`'s postinstall script (it downloads esbuild's platform-specific native binary) under a lockdown policy — if `npm install-scripts ls` shows it blocked, `npm install-scripts approve esbuild` (and whatever else is blocked) before relying on esbuild actually working; a blocked postinstall leaves `esbuild`'s JS wrapper unable to find its binary.
3. **`config/assets.js`** (the Ruby CLI's `hanami assets compile`/`watch` runs this file directly, forking `node config/assets.js -- --path=app --dest=public/assets`): the generated stub is just `await assets.run({ esbuildOptionsFn: (args, esbuildOptions) => esbuildOptions })`. For Vue specifically, add this inside `esbuildOptionsFn`:
   ```js
   esbuildOptions.alias ??= {};
   esbuildOptions.alias.vue = "vue/dist/vue.esm-bundler.js";
   ```
   **Why this matters, and why it's easy to skip past:** the npm `vue` package's `"module"` field points at `vue.runtime.esm-bundler.js` — runtime-only, no template compiler — by default. If your root component has no `render`/`template` of its own and you're relying on Vue 3's in-DOM template feature (`createApp({}).mount('#app')` compiling `#app`'s *existing* server-rendered innerHTML as its template — exactly what a direct Rails-to-Vue port of a `#app`-wrapped layout needs), that silently requires the compiler-included build. Without the alias, mounting onto real content doesn't throw or warn either — it just finds no usable render path and leaves the DOM as-is (see the no-op symptom below). Check which build a reference implementation of the same library actually aliases to before assuming the default resolves correctly; it usually doesn't, and the library's own docs rarely call this out for you.
4. **Entry point** at `app/assets/js/app.js` (hanami-assets' default entry-point glob), importing the library and its CSS as real npm packages, with the rest of the page's own CSS pulled in via `import "../css/app.css"` so one entry point produces both a JS and a CSS output addressable by the same manifest key (`stylesheet_tag "app"` / `javascript_tag "app"` in the layout — not two separate `<link>`/`<script>` tags pointed at hashed filenames by hand).
5. **Compile with `bundle exec hanami assets compile`** (production: minified, hashed filenames) or `bundle exec hanami assets watch` (dev: unminified, unhashed, for `bin/dev`) — either writes `public/assets/assets.json` (the manifest `stylesheet_tag`/`javascript_tag` read) plus the bundled files. `public/assets/` is generated output — gitignore it (`/public/assets/` alongside `/node_modules/`), don't commit it, and run the compile step as part of `bin/setup`/CI, not as a one-off by hand.

**Two more things have to line up, independent of the Vue-alias fix above, or the mount still silently does nothing:**

- **`javascript_tag` must be at the end of `<body>`, not in `<head>`.** esbuild's default bundle format here is a plain IIFE, not `type="module"` — Hanami's `javascript_tag` helper doesn't add `defer`/`type="module"` on its own. A `<script src="...">` with neither attribute in `<head>` runs synchronously during HTML parsing, *before* the body's mount target exists. `app.mount('#app')` then finds no container and returns early — no error, no warning, DOM completely untouched. If you ported a layout that had its script tag in `<head>` (common when the original Rails `<%= javascript_include_tag %>` was there), move it.
- **Vue's runtime template compiler needs `'unsafe-eval'` in the CSP.** It turns the compiled template into a callable function via `new Function(...)`, which Hanami's default `content_security_policy[:script_src]` (`'self'`, no `'unsafe-eval'`) blocks outright — this throws a real, catchable `EvalError` ("call to Function() blocked by CSP"), unlike the two silent failure modes above. Add it once you're using any library that compiles templates at runtime rather than ahead-of-time:
  ```ruby
  config.actions.content_security_policy[:script_src] += " 'unsafe-eval'"
  ```

**Debugging technique, since two of these three failure modes (missing alias, script placement) produce zero error and zero warning:** don't trust `app.config.errorHandler`/`warnHandler` alone — compiler-level warnings that happen before any component instance exists don't route through them, they go straight to `console.warn`/`console.error`. Temporarily wrap both in `app.js` to capture into a `window` global:
```js
window.__consoleCapture = "";
["warn", "error"].forEach((level) => {
  const orig = console[level];
  console[level] = (...args) => {
    window.__consoleCapture += level + ": " + args.join(" ") + "\n";
    orig(...args);
  };
});
```
then read `page.evaluate_script("window.__consoleCapture")` from a throwaway system spec. Also wrap the mount call itself in `try/catch`, capturing `e.name`/`e.message`/`e.stack` separately into another `window` global (`e.stack` alone, printed via `String(e)`, can render as just the frame list with no message line in some browsers) — this is what actually surfaced the CSP `EvalError` here, after the alias and script-placement fixes had already ruled out the two silent causes. Delete the instrumentation once the real cause is found; don't ship it.

**A Hanami bug this can surface, unrelated to the JS side but easy to misdiagnose as part of it: `Hanami::Action::Response#render` never forwards `response.format` to the view.** If an action does `response.format = :rdf` (or any non-default format) for a format-switching endpoint, the paired `Views::*#call` still gets invoked with `format: config.default_format` (`:html`) — `Hanami::Extensions::Action::InstanceMethods#finish` calls `res.render(view, **view_input(req, res))`, and `view_input` only merges request params and response exposures, never `response.format` itself. The symptom: the wrong template/layout renders (an `:rdf` endpoint comes back wrapped in the full HTML layout) with no error at all. Fix it once, on the app's base `Action`, by overriding `view_options`:
```ruby
def view_options(request, response)
  format = response.format
  format && format != :all ? super.merge(format: format) : super
end
```
**The `format != :all` guard is required, not optional.** `response.format` falls back to deriving a format from `content_type` when no action ever called `response.format=` explicitly, and for a plain request with no `Accept` negotiation that resolves to `:all`, not `:html`. Forwarding it unconditionally (`super.merge(format: response.format)`) breaks *every other view in the app* with `Hanami::View::TemplateNotFoundError: Template '...' for format 'all' could not be found` — this is the kind of regression that looks like total unrelated chaos (specs failing across completely different resources) until you trace it back to the one shared base-class change.

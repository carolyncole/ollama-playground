# RepecwpHanami

🌸 Welcome to your Hanami app!

## Getting started

- Set up the project with `bin/setup`
- Run the server with `bin/dev`
- View the app at [http://localhost:2300](http://localhost:2300)
- Run the tests with `bundle exec rake`

## Useful links

- [Hanami](https://hanakai.org/hanami)
- [Hanami guides](https://hanakai.org/learn#hanami)

## This app, in this container

Ported from `../repecwp` (Rails). `config/db/migrate/`, `app/relations/`, `app/repos/`,
`app/structs/` cover the `archives`, `papers`, `series`, and `users` tables; `app/views/` +
`app/templates/` cover the `archives`/`series`/`papers` index/show/new/edit pages (see "Views"
below); `app/actions/` + `config/routes.rb` now wire all of it up to real HTTP endpoints, with
sessions and a Warden/OmniAuth auth layer (see "Actions, routes, and auth" below). The app is a
real, running Hanami app now — `bin/dev` serves every archives/series/papers CRUD page, `/health.json`,
and the OmniAuth login/logout flow.

- **Bundler**: every `bundle`/`hanami` command in this container needs `BUNDLE_PATH=/usr/local/bundle`
  set explicitly (e.g. `BUNDLE_PATH=/usr/local/bundle bundle exec rspec`) — without it, Bundler
  can't find gems that are actually installed there.
- **Postgres**: this container ships no running Postgres server by default — see
  [Postgres for testing](#postgres-for-testing) below to install and start one.
- **Ported Rails specs, now real**: `spec/requests/{archives,series,health_monitor}_spec.rb` (from
  `../repecwp`'s `spec/requests/`) are real, passing specs now that their routes/actions exist.
  `spec/system/accessibility_spec.rb` is the one exception still `pending` — see "Still pending, and
  why" below.
- **New system specs, now real**: `spec/system/{archives,series,papers}_spec.rb`. repecwp
  itself never had real system-spec coverage for these resources — only scaffold-generated
  controller specs that checked `assigns(...)` and several `skip`ped examples — so these started
  as fresh specs written from `app/controllers/*_controller.rb` and `app/views/**/*.html.erb` in
  `../repecwp`. They were then written back into `../repecwp` itself as real, passing
  `spec/features/{archives,series,papers}_spec.rb` (confirming the behavior they assumed was
  actually correct, and fixing one real gap found in the process — `config/environments/test.rb`
  was missing `allow_forgery_protection = false`, needed for Capybara to exercise Rails'
  `method: :delete` links) — these Hanami versions were then re-synced from that verified source,
  so they're a true port, not a guess, and now that `app/actions/` + `config/routes.rb` exist, every
  example in all three files passes for real (no more `pending`). They cover index/show/new/edit per
  resource, every one of each model's fields (including urls and the papers→series association), and
  intentionally capture the real (sometimes inconsistent) authorization rules observed in that code,
  e.g.: archives/series require only *any* signed-in user to create or edit, not specifically an
  admin — `admin?` just hides links and forms in the view; papers' `index` uniquely requires sign-in
  (unlike archives/series, where it's public); and papers' index page shows Edit/Destroy links to
  any signed-in user even though the edit page itself is admin-gated.
- **Ported view specs, now real**: `spec/views/{archives,series,papers}_spec.rb`, from `../repecwp`'s
  `spec/views/**/*.html.erb_spec.rb`. Those are Rails scaffold specs that stub an instance variable
  and `assert_select` on a bare ERB render — mostly redundant with the system specs above, which
  exercise the same content through a real page visit. They're ported anyway for the layer Rails
  never had: Hanami's View class, which exposes data to the template separately from the template
  itself (`app/views/<resource>/<action>.rb` — see
  `.claude/skills/rails-to-hanami/references/layer-mapping.md` §7). `spec/views/menu_spec.rb` is the
  one exception still `pending` — see "Still pending, and why" below.
  **Gotcha that bit this exact set of specs**: the `Views::*` describe blocks call `Factory[...]`
  directly and need the `:db` tag (or `type: :feature`) for that — without it,
  `database_cleaner-sequel` never runs for them (see `spec/support/db/cleaning.rb`), so every
  record they create leaks into the shared test database and can break an unrelated, later
  example's exact-count assertion. It's intermittent — only shows up depending on example run
  order — so don't trust a single green `bundle exec rspec` after adding a spec that touches the
  database; run it a few times with different `--seed` values first.
- **Still pending, and why**: `spec/views/menu_spec.rb` (4 examples) and
  `spec/system/accessibility_spec.rb` (3 examples) are the only ones left `pending` — not because a
  Hanami layer is missing (routes, actions, sessions, and Warden/OmniAuth all exist and work now),
  but because both need a real JS-capable browser. The shared menu
  (`app/templates/shared/_menu.html.erb`) is a `<lux-menu-bar :menu-items="[...]">` Vue custom
  element — true in `../repecwp` too — so its "Login"/"Logout" links only exist inside a JSON-ish
  attribute string until Vue renders them client-side; Capybara's rack_test driver never runs JS, so
  it can't see them. `accessibility_spec.rb` is marked `js: true` for the same underlying reason
  (axe-core itself needs to run in a real page), and this app's Gemfile doesn't pull in
  `selenium-webdriver` or a browser, so it'd raise `Capybara::DriverNotFoundError` rather than fail
  an assertion if it weren't `pending`. Un-pend both once a JS driver is added — see each file's own
  comment for specifics.

## Actions, routes, and auth

Ported from `../repecwp`'s `app/controllers/*.rb` + `config/routes.rb` (layer-mapping.md §3) and
`config/initializers/{omniauth,session_store}.rb` (§4, §15). `app/action.rb` is the shared base
class; `app/actions/{archives,series,papers}/{index,show,new,create,edit,update}.rb` (plus
`papers/destroy.rb`) are one class per controller action, matching the views/templates that already
existed. `app/actions/health/show.rb`, `app/actions/omniauth_callbacks/entra_id.rb`, and
`app/actions/logout/destroy.rb` round out the rest of `../repecwp`'s controllers.

What changed, and why, in porting these:

- **Sessions + Warden + OmniAuth, wired by hand in `config/app.rb`** (no Devise equivalent exists —
  layer-mapping.md §4/§15): `config.actions.sessions = :cookie, {...}` turns on
  `response.flash`/`request.session`; `Warden::Manager` holds the signed-in uid in that session
  between requests (nothing else — there's no local login form, only SSO, so Warden never
  authenticates anything itself); `OmniAuth::Builder` with the `entra_id` provider handles the real
  OAuth2 round trip. In test, `OmniAuth.config.test_mode = true` short-circuits that round trip (see
  `spec/support/warden.rb` for `login_as`, which is Warden's own test mode, not OmniAuth's).
- **`current_user` lives on `app/action.rb`, looked up once per request**, not re-queried by the view
  layer — the same "mistake to skip, not repeat" layer-mapping.md §4 calls out. It overrides
  `view_context_options` to merge `current_user:` into the `Context` built for every render, and adds
  a `require_authentication` `before` hook (mirrors `authenticate_user!`) for actions that need it.
  Warden only ever stores the *uid* in the session (see `Repos::UserRepo#find_by_uid`, added for
  this) — never a full user record — the same way a spec's `login_as user.uid` only knows the uid.
- **No admin check at the action level, anywhere** — faithfully preserving a real quirk of
  `../repecwp`: `admin?` only ever gates what a template renders (forms, Edit/Destroy links), never
  what an action will actually do. A non-admin who's merely signed in can still successfully POST/PATCH
  to `archives`/`series`/`papers` update endpoints the UI hides the form for. Don't "fix" this to add
  admin enforcement without checking with whoever owns `../repecwp` first — it'd be a real behavior
  change, not a bug fix.
- **`Repos::PaperRepo#for_series`** is new — `Views::Series::Show` needs "every paper in this series"
  (mirrors Rails' `@series.papers`), and `SeriesRepo#get` deliberately doesn't combine `papers` (see
  "Views" below).
- **`app/actions/papers/attributes.rb`** holds the one param allowlist (`FIELDS`, mirroring
  `PapersController#paper_params`) shared by `Create`/`Update` via `include Attributes` — paper has
  22 permitted fields, too many to duplicate verbatim across two classes. It also coerces the form's
  `suppress` ("0"/"1" strings) to a real boolean and `series_id` to an integer.
- **No named routes / path helpers** — `config/routes.rb` spells out plain `get`/`post`/`patch`/
  `delete` paths (hanami-router has no `resources` helper), but routes still aren't given `as:` names;
  actions redirect with literal strings (`"/archives/#{archive.id}"`), matching the literal path
  strings already in every template's `href`/form `action` (see "Views" below) rather than
  introducing one inconsistent idiom alongside the other.
- **Not ported**: the legacy `priseri`/`priarch` short URLs and the per-series RDF routes/rendering
  (`format.rdf { render rdf: ... }`) — no spec needs RDF output, and it's the only format these
  actions would otherwise need to negotiate at all.
- **`#notice` flash div restored** on `archives/series/papers`' `index.html.erb`/`show.html.erb`
  (dropped earlier, before sessions existed) — `response.flash[:notice] = "..."` after
  create/update/destroy, rendered via `<%= flash[:notice] %>` (available on `Context` for free once
  sessions are on).
- **`Context#flash` overridden** to return `{}` outside a real request (`request?` check) instead of
  raising `Hanami::ComponentLoadError` — every `spec/views/*_spec.rb` renders a View directly, with no
  action/request behind it, and the templates' `flash[:notice]` needs to degrade gracefully there.
- **Capybara's rack_test driver registered with `respect_data_method: true`**
  (`spec/support/features.rb`) so `click_link "Destroy"` on `data-method="delete"` links (papers'
  index) actually issues a DELETE — the same trick `../repecwp`'s own Capybara setup relies on, just
  without the CSRF wrinkle Rails has (this app has no `config.actions.csrf_protection` enabled).

## Views

Ported from `../repecwp`'s `app/views/**/*.html.erb` + `ApplicationHelper`. `app/view.rb`,
`app/views/context.rb`, `app/views/helpers.rb`, and `app/templates/layouts/app.html.erb` are the
base scaffold `hanami new` would have generated without `--skip-view` (added by hand here — see
`.claude/skills/rails-to-hanami/references/layer-mapping.md` §13 for why that's needed at all).
`app/views/{archives,series,papers}/{index,show,new,edit}.rb` + matching
`app/templates/{archives,series,papers}/*.html.erb` are straight ports of the Rails ERB, each
confirmed to actually render correctly (not just "doesn't raise") via a smoke test calling
`View.new.call(...)` directly before being left in place.

What changed, and why, in porting these:

- **Every `href`/form `action` is a literal path string** (`"/archives/#{archive.id}"`), not a
  router helper — written before `config/routes.rb` had any entries to resolve a named route against,
  and left that way once routes did exist (see "Actions, routes, and auth" above) for consistency
  with how actions redirect.
- **`current_user` comes from `Context`, not an exposure.** The shared layout's menu partial needs
  it, and a Hanami view's own exposures aren't visible inside its layout template (only `Context`
  methods are, via `Hanami::View::Scope#method_missing` delegation) — confirmed by testing both
  ways in a disposable scaffold app before settling on this. Every call site that needs a
  non-guest `current_user` passes `context: RepecwpHanami::Views::Context.new(current_user: user)`.
- **No simple_form here** — Rails' `_form.html.erb` partials used it for the archives/series/papers
  forms; these are hand-written plain HTML with the same field `id`/`name` attributes
  (`id="archive_handle"`, `name="archive[handle]"`, etc.), since simple_form itself is a Rails
  integration with no Hanami equivalent.
- **`SeriesRepo#all` now does `.combine(:papers)`** (it didn't before) — the index view shows each
  series' paper count, which needs it. `#get` still doesn't combine `papers`; `Series::Show`
  exposes `papers` as its own argument instead (the repo doesn't have a dedicated
  "papers for this series" query yet).
- **`format_authors`/`series_link` moved to `app/views/helpers.rb`** (`RepecwpHanami::Views::Helpers`)
  from Rails' `ApplicationHelper` — both are template-presentation logic, not core domain logic, so
  they didn't belong on `RepecwpHanami::Structs::Paper` the way `format_file_url` does.
  `series_link` takes the already-loaded series struct directly instead of re-fetching it by id
  the way the Rails version did.
- **Real bug found and fixed along the way**: `spec/support/factories.rb`'s `Factory[...]` was
  returning plain `ROM::Struct` instances, not `RepecwpHanami::Structs::*` — so `Factory[:user,
  role: "admin"].admin?` raised `NoMethodError`. `ROM::Factory.configure` only accepts `rom` inside
  its config block (not `struct_namespace`, despite looking like it should); fixed by chaining
  `.struct_namespace(RepecwpHanami::Structs)` onto the configured factory afterward. This had been
  latent since the structs were added — nothing exercised `Factory[...]`'s own struct type directly
  until a view needed to call a struct method on one.

### CSS

`public/application.css`, ported from `../repecwp`'s `app/assets/stylesheets/*.scss`. Sprockets
would have compiled `application.scss` + `scaffolds.scss` + `archives.scss` + `papers.scss` +
`series.scss` into one `application.css`; this is that, by hand, as one plain CSS file (SCSS
nesting like `a { &:hover { ... } }` flattened to `a:hover { ... }`). `archives.scss`/`series.scss`
turned out to have no actual rules in them (just the generator's boilerplate comments), and the
`require jquery-tablesorter/theme.black-ice` in `application.scss`'s manifest wasn't ported either
— that theme's CSS targets `.tablesorter-blackice`, a class jquery-tablesorter's JS adds at
runtime, which never matched the plain `.tablesorter` class these views actually use, so
`scaffolds.scss`'s own `table.tablesorter` rules are what really styled these tables, not the
theme.

No `hanami-assets` here (`--skip-assets`), so `public/` isn't served automatically — served instead
via a `Rack::Static` mount in `config/app.rb` (`layer-mapping.md` §14), referenced from the layout
with a plain `<link rel="stylesheet" href="/application.css">`. This was wired up before
`config/routes.rb` had any real routes, when `Hanami::Web::Welcome` (the catch-all that gives a
brand-new Hanami app something to show at `/`) still intercepted every path ahead of `Rack::Static`
(see `layer-mapping.md` §14's gotcha) — so it could only be verified by calling `Rack::Static`
directly, bypassing the rest of the stack. Now that real routes exist (see "Actions, routes, and
auth" above), `curl http://localhost:2300/application.css` confirms the real end-to-end path too.

## Postgres for testing

This app uses Postgres (`DATABASE_URL` in `.env`/`.env.test`), but the dev container has no
database server pre-installed — only the `libpq` client libraries. The steps below install one,
start it, and create the two databases the app expects. They're also what to re-run from scratch
if you get a fresh container.

### 1. Install the server

```bash
apt-get update -qq
apt-get install -y postgresql postgresql-contrib
```

This installs Postgres 17 and initializes a data directory at `/var/lib/postgresql/17/main`, but
does **not** start it — this container has no init system to do that automatically.

### 2. Start it

```bash
pg_ctlcluster 17 main start
```

Check it's up with `pg_lsclusters` — it should show cluster `17 main` as `online`. If the
container restarts, this is the one command you need to re-run before `bin/dev`,
`hanami db migrate`, or `bundle exec rspec` will work again (nothing else below needs repeating).

### 3. Create the role and databases

The app connects as `root`/`postgres` (matching `.env`/`.env.test`); create that role and the
dev/test databases once:

```bash
su postgres -c "createuser -s root"
su postgres -c "psql -c \"ALTER ROLE root WITH PASSWORD 'postgres';\""
su postgres -c "createdb -O root repecwp_hanami_development"
su postgres -c "createdb -O root repecwp_hanami_test"
```

(`createuser -s` makes `root` a superuser, which is overkill for a real deployment but fine for a
throwaway dev container.)

### 4. Load the schema and run the tests

```bash
BUNDLE_PATH=/usr/local/bundle bundle exec hanami db migrate
BUNDLE_PATH=/usr/local/bundle bundle exec rspec
```

`hanami db migrate` runs against both `repecwp_hanami_development` and `repecwp_hanami_test`
(RSpec's `database_cleaner-sequel` setup in `spec/support/db/cleaning.rb` handles resetting state
between examples — you don't need to re-migrate between test runs).

### Troubleshooting

- `psql: error: connection to server ... failed: fe_sendauth: no password supplied` — you're
  connecting over TCP (`-h 127.0.0.1`) without `-U root` and a password; either pass
  `-U root -h 127.0.0.1` (and the password), or drop `-h` to connect over the local Unix socket
  instead, which authenticates by OS user via `peer` auth (see `pg_hba.conf`).
- `FATAL: database "repecwp_hanami_development" does not exist` — step 3 wasn't run, or wasn't run
  against the same Postgres data directory (check `pg_lsclusters` for the right one).
- `could not connect to server: Connection refused` — the server isn't running; redo step 2.

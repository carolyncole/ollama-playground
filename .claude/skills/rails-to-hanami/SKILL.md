---
name: rails-to-hanami
description: Guides converting a Ruby on Rails application (or any Rails-shaped codebase) to Hanami 2.x — models to relations/repos/structs, controllers to actions, ERB views to Hanami views/templates, Devise/OmniAuth to Warden+OmniAuth, ActiveRecord migrations to ROM migrations, and Rails service objects to dry-operation. Use this whenever the user asks to port, migrate, or rewrite a Rails app (or a slice of one — a model, a controller, an auth flow) to Hanami, asks how a specific Rails concept (a model, a controller action, a rake task, jbuilder JSON, Devise, rolify/roles, Capistrano deploy) maps onto Hanami, or is actively working inside a Hanami app that started life as a Rails port and needs the next Rails feature ported over. Also trigger if the user mentions Hanami alongside ActiveRecord, dry-operation, dry-monads, ROM/Sequel relations, or asks to set up a Hanami action/view/operation from scratch in a Rails-migration context.
---

# Rails → Hanami conversion

Patterns here are distilled from a real, completed migration — `pulibrary/orcid_princeton` (Rails 7/8, Devise, ActiveRecord, Postgres) ported PR-by-PR to `pulibrary/orcid_princeton_hanami` (Hanami 2.x, ROM/Sequel, Warden+OmniAuth, dry-operation) — not from Hanami's docs in the abstract. Every pattern below is what that team actually shipped, including the parts they got wrong on the first try and fixed in a follow-up PR. Lean on that: it tells you not just the target shape but the safe order to build it in.

A second pass — actually porting a separate, much simpler Rails app's one CRUD resource (no auth, no validations, no JSON) through to a fully green test suite on Hanami 3 — confirmed the shape of all of this and surfaced a handful of framework mechanics the orcid PR history never had to show, because that app already had them configured from early on: action auto-render, session/flash setup, serving static files without `hanami-assets`, params validation enforcement, form helpers, and — once that app's own layout turned out to load Vue + a design-system component library — wiring up a real `hanami-assets` pipeline from a cold start, including the specific, mostly-silent ways a naive CDN-script port of that fails. Those are folded into `layer-mapping.md` §13-§18. That pass also turned on a real OmniAuth provider login (Entra ID/OAuth2) end-to-end, surfacing two further gotchas folded into §4: Hanami's own CSRF token is the wrong *format* to reuse for OmniAuth's request-phase check (not just a config-wiring issue), and Chrome (not Firefox, so not caught by the system-spec suite) enforces CSP's `form-action` across a login form's redirect chain to the external provider.

Read `references/layer-mapping.md` before touching code for any specific layer (models, actions, auth, JSON, rake, deploy, service objects) — it has concrete before/after snippets for each. Read `references/sequencing-checklist.md` before planning the overall migration — it has the phase order that worked and the specific mistakes to skip past instead of repeating.

## The core mental shift

Rails is "fat model, fat-ish controller." Hanami is six thin layers, each with one job:

```
relation (schema)  →  repo (queries/commands)  →  struct (pure logic on attributes)
                                                         ↓
                         operation (fallible business logic, Success/Failure)
                                                         ↓
                    action (HTTP: params, auth, call collaborators, render/redirect)
                                                         ↓
                         view (presenter: exposes data to the template)
                                                         ↓
                              template (still ERB — this barely changes)
```

One Rails `User < ApplicationRecord` becomes **four** Hanami files (relation + repo + struct + migration). One Rails `UsersController` with several actions becomes **one class per action** (`Actions::Users::Show`, `Actions::Users::ValidateTokens`, ...), not one big class with several methods. Don't try to preserve Rails' file:class ratio — expect more, smaller files.

**Keep the controller's plural directory name** — `app/actions/users/`, `app/views/users/`, `app/templates/users/`, not the singularized `user/`. Hanami doesn't care either way (routing and view auto-render just match whatever directory/key you pick), so a singular directory won't error — it'll just be needlessly inconsistent with the `UsersController`/`app/views/users/**` it came from, and with how every other Hanami example you'll find does it. If you've already generated into a singular directory, it's a clean `git mv` of three folders plus a one-line `module` rename per file to fix, no routing logic to untangle (§1, §3).

## Before starting: assess what you're porting

Ask (or infer from the repo) which of these apply, since they change the plan:
- Is this a full-app port, or one slice (e.g. "port just the auth flow" or "port the User model")? Reference files cover both; don't run the full sequencing checklist for a single-model port.
- What does the Rails app use for auth? Devise+OmniAuth ports differently than a plain session-based login (see `layer-mapping.md` §4).
- Does it use `rolify`/CanCan/Pundit for authorization? There's a much simpler direct pattern that replaces all three (§5).
- Any endpoints serving both HTML and JSON (jbuilder)? There's a specific Tilt-based trick for this — don't rewrite the jbuilder templates (§6).
- Rake tasks, Capistrano deploy — these port with far less change than the app layer itself; don't over-invest time here relative to the model/action/view work (§8, §11).
- Does the Rails model have any validations, or does a controller action do anything beyond "fetch params, call the model, redirect"? If not — a plain CRUD resource with an unvalidated model — skip the dry-operation/Success-Failure layer (§12) for it entirely. A repo call directly in the action is the honest port of "nothing can fail here"; don't add failure-handling machinery the Rails source doesn't have.
- How much of `hanami new`'s scaffold do you actually need right now? `--skip-view`/`--skip-assets`/`--skip-mailer` are fine for a models-only slice, but adding `hanami-view` back in later means hand-creating the base files `hanami new` would otherwise have generated — see §13.
- Does the Rails app load a real client-side JS component library (Vue, React, a design system) rather than just a hand-written CSS file and vanilla-JS helper? A plain `Rack::Static` mount (§14) is enough for the latter; the former needs a real `hanami-assets` pipeline — don't try to shortcut it with CDN `<script>` tags, which fail silently (§18).

## Migration order (short version — see the checklist file for the full rationale)

1. Skeleton: CI, linting, an empty Hanami app deployed through the same pipeline as Rails.
2. Static, no-DB, no-auth pages (a health check, a version/about page) — proves the action→operation→view→template plumbing end to end before the database is involved.
3. The one core DB model everything else hangs off of: relation + repo + struct + migrations (same migration filenames/timestamps as Rails, translated to ROM syntax).
4. Shared UI chrome (header/footer/layout) — needed early since most later specs render through it.
5. Associated models (roles, tokens, etc.), each as its own small change once the core model is solid.
6. Authentication (Warden + OmniAuth), then authorization (a struct boolean + a reusable `before` hook).
7. The primary user-facing feature, in whichever formats Rails served it (HTML, JSON, CSV...).
8. Supporting actions, rake tasks, deployment config.
9. A hardening pass: idempotency on anything rake-driven, consistency cleanup on Success/Failure pattern matching once several operations exist. This is real, expected work — budget for it, don't treat "it's ported" as "it's done."

Don't try to make every layer perfect on the first PR for a given feature. The source migration's own history shows `current_user` logic landing in the wrong layer and getting moved one PR later, naive `if x.is_a? Success` becoming `case/in Success` once the idiom stabilized, and a rake-file location getting corrected two PRs after it was first added. Ship the simplest working version of a layer, then follow up — that's the pattern that actually happened, not a hypothetical ideal.

## Quick-reference layer mapping

| Rails | Hanami | Detail |
|---|---|---|
| `app/models/foo.rb` (ActiveRecord) | `app/relations/foos.rb` + `app/repos/foo_repo.rb` + `app/structs/foo.rb` | §2 |
| `app/controllers/foos_controller.rb` | `app/actions/foos/<verb>.rb` — **plural**, same as the controller — one class per action | §3 |
| Devise / `omniauth-cas` | Warden + OmniAuth wired directly in `config/app.rb`, no Devise | §4 |
| `rolify` / CanCan / Pundit | two relations (`roles`, `join_table`) + a struct boolean + a `before` hook | §5 |
| `*.json.jbuilder` | same jbuilder templates, registered with Tilt for the `:json` format | §6 |
| `app/views/foos/**/*.html.erb` + helpers | `app/templates/foos/**/*.html.erb` (same ERB) + `app/views/foos/**/*.rb` presenter with `expose` — same plural `foos/` as the action | §7 |
| `lib/tasks/*.rake` | same path, same namespaces; bodies call repos/operations instead of AR | §8 |
| `spec/models`, `spec/controllers` | `spec/structs`, `spec/repos`, `spec/operations`, `spec/actions`, `spec/views` | §9 |
| `app/services/*.rb` | `app/operations/*.rb` if it can fail (Success/Failure), `app/service/*.rb` (singular) if it can't | §10, §12 |
| Capistrano | same `Capfile`/`config/deploy*.rb`, only asset-compile command + deploy hooks change | §11 |
| `db/migrate/*.rb` (`ActiveRecord::Migration`) | `config/db/migrate/*.rb` (`ROM::SQL.migration do ... end`) | §2 |
| `config.session_store`/`secret_key_base` | `config.actions.sessions = :cookie, {secret: ...}` in `config/app.rb` — not on by default, even in a full `hanami new` | §15 |
| `app/assets/**`, Propshaft/importmap | if you haven't brought in `hanami-assets`, a plain `Rack::Static` mount in `config/app.rb` serving `public/` | §14 |
| `app/assets/javascripts/application.js` mounting Vue/a component library | real `hanami-assets` pipeline (gem + `package.json` + `config/assets.js`), not CDN `<script>` tags | §18 |

Section numbers above refer to `references/layer-mapping.md`.

## Testing note (easy to miss)

Rails gives you free transactional test isolation. Hanami/ROM does not — wire `database_cleaner-sequel` yourself (`spec/support/db/cleaning.rb` in the reference migration) or every `:db`-tagged spec will leak state into the next one. Do this when you set up the Hanami app's spec suite, not after you've already written fifty specs that pass in isolation but fail in combination.

If the Rails app has an existing RSpec system-test suite (Capybara), the fastest path is: copy those spec files into the Hanami app's `spec/system/` almost unchanged, mark every example `pending` with a note on what Hanami layer is missing, then un-pend each one as you build that layer. This gives you a literal checklist of "is the port done yet" instead of having to reconstruct test coverage from scratch.

An action needs no HTTP server or router to test — `SomeAction.new.call(params_hash)` runs it directly and returns a real `Hanami::Action::Response`, including working session/flash access. Route params and form params are both plain string keys in that hash (`{"id" => "3", "book" => {"title" => "x"}}`), same as a real request — there's no Rails-style automatic type casting unless you declare a `params do ... end` schema, so coerce by hand (`request.params[:id].to_i`) if you don't.

Watch what `hanami generate action` leaves behind: it auto-creates a matching `spec/actions/.../*_spec.rb` stubbed with empty params (`let(:params) { Hash[] }`) and a bare `it "works"`. For a `create`/`update`-style action this isn't just a no-op to delete — calling it with no params can succeed anyway (e.g. inserting an all-nil row) and, because the generated spec isn't tagged `:db`, that row survives past the example and pollutes every later spec's `repo.all`. Replace these stubs with real params and a `:db` tag before trusting a green run.

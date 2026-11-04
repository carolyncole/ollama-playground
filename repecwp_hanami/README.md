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

Ported from `../repecwp` (Rails) as a models-only slice: `config/db/migrate/`, `app/relations/`,
`app/repos/`, `app/structs/` cover the `archives`, `papers`, `series`, and `users` tables. No
`app/actions/`/`app/views/` yet — this app was generated with `--skip-view --skip-assets
--skip-mailer`.

- **Bundler**: every `bundle`/`hanami` command in this container needs `BUNDLE_PATH=/usr/local/bundle`
  set explicitly (e.g. `BUNDLE_PATH=/usr/local/bundle bundle exec rspec`) — without it, Bundler
  can't find gems that are actually installed there.
- **Postgres**: this container ships no running Postgres server by default — see
  [Postgres for testing](#postgres-for-testing) below to install and start one.
- **Ported Rails specs, intentionally pending**: `spec/system/accessibility_spec.rb` (from
  `../repecwp`'s `spec/features/accessibility_spec.rb`) and `spec/requests/{archives,series,health_monitor}_spec.rb`
  (from `../repecwp`'s `spec/requests/`). Every example is `pending` with a note on the Hanami
  layer it needs — there are no routes/actions/views or auth yet for any of them to exercise.
  Un-pend each one as that layer gets built; `bundle exec rspec` should keep reporting them
  `pending`, never an error, until then.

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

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
- **Postgres**: this container ships no running Postgres server by default. One was installed and
  started for this app (`apt-get install postgresql`, `pg_ctlcluster 17 main start`), with a
  superuser role `root`/password `postgres` and two databases, `repecwp_hanami_development` and
  `repecwp_hanami_test` (see `.env` / `.env.test`). If the container restarts, re-run
  `pg_ctlcluster 17 main start` before `bin/dev`, `hanami db migrate`, or `bundle exec rspec`.

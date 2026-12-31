# End-to-end tests

Playwright drives the client against a real foxy_server with its own database, `foxy_e2e`.
Google Sign-In and Google Pay are replaced in the browser (`fakes/google.ts`), and the server
checks the fake token against `fakes/tokeninfo.ts`. The client code is the same as in production.

## Server

It needs a foxy_server build that allows a fake tokeninfo
([foxy_server#201](https://github.com/shevchenkcoigor/foxy_server/issues/201)):
`cmake --preset ninja-e2e && cmake --build --preset ninja-e2e`.

When the server runs on another machine (`<host>`, checkout `<server>`):

```bash
# recreate foxy_e2e with the data the tests expect
scp e2e/seed.sql <host>:/tmp/foxy-e2e-seed.sql
ssh <host> '<server>/scripts/e2e-db.sh /tmp/foxy-e2e-seed.sql'

# keep this running: the server, with tunnels for it and for the fake tokeninfo
ssh -tt -o ExitOnForwardFailure=yes -L 8090:127.0.0.1:8090 -R 9099:127.0.0.1:9099 <host> \
    'FOXY_TEST_TOKENINFO_HOST=http://127.0.0.1:9099 <server>/scripts/e2e-server.sh'
```

On the same machine, run both scripts directly.

## Tests

```bash
npx playwright install chromium   # once
npm run e2e
```

The tests start the fake tokeninfo (port 9099) and their own dev server (port 5175), so a
running `npm run dev` can stay. `E2E_SERVER_URL` overrides `http://localhost:8090`.

Each run signs in as a new shopper, so the database does not have to be recreated between runs.

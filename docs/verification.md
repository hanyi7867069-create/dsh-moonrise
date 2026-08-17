# Local verification notes

Verified 2026-08-17 against `dsh 0.1.0-rc.6`.

1. `dsh plugin --profile web add ./dsh-moonrise` — installs.
2. `dsh --profile web --dump-config` — shows the `# == dsh-moonrise` layer.
3. `dsh --profile web --port 3091` — boots with no console errors.
4. `GET /plugins/dsh-moonrise/client.js` — 200.
5. Console: `[dsh-moonrise] registered: light, dark, moonrise`.
6. With `?theme=moonrise`: `body` background `#0d1017`, brand `#f0b75f`,
   `data-ds-dark-theme` set.
7. `npm pack` produces the release tarball.

## Gotchas found along the way

- A client bundle's `package.json` must export the package root (`"."`), or the
  host loader fails with `No "exports" main defined`.
- The built-in Appearance row only lists Light/Dark/System; third-party themes
  are selected through market/theme-picker UIs (or the `?theme=` dev aid here).
- The async settings-scope adoption can overwrite an in-process theme
  preference shortly after boot; the dev aid re-asserts it.

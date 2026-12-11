# Device proxies

Admin > Device Proxies manages the device proxies of a domain
(`/api/engine/v2/device_proxies`). A device proxy fetches from a device or a
vendor API with stored credentials, at
`/api/engine/v2/proxy/device/<slug>/<scheme>/<host>/<path>` and
`/api/engine/v2/proxy/image/...`. The code is in `src/app/admin/device-proxies`.

## Domains

The API keeps each device proxy in one domain:

- When organisations are kept separate (`tenancyEnforced`), requests take
  `authority_id`, so the picker lists the domains of the selected
  organisation.
- Otherwise the API always uses the domain of the login, and ignores
  `authority_id`. The picker then lists only that domain. Backoffice loads it
  on its own (`organisation_id: null`), because the domain list keeps to the
  selected organisation, which may not own the login domain. If this lookup
  fails, the page shows the error and Retry.

The proxy routes look up the slug in the domain of the request. Test request
therefore works only for the proxies of the login domain. For other domains,
copy the image URL of the proxy, replace `<host>` and `<path>` with those of
the device, and use the URL on that domain.

## Secrets

The API never sends secret values, only `secret_keys`. A save with `secrets`
replaces the whole object, so editing a proxy keeps its secrets until the user
chooses Replace secrets. The list then replaces the stored secrets, so the
user removes the keys to drop and enters the value of each other key again. A
key with an empty value is saved with an empty value. Values are sent as text.
Without a script, the keys of the auth type need values, as the API checks.

## Script checks

`checkProxyScript` in `device-proxy.utilities.ts` checks a script without
running it:

- errors, which stop a save: a syntax error (the script compiles as the body
  of an async function, which parses it but does not run it), no default
  export or more than one (`export default` or `export { x as default }`),
  `require`, and imports of Node modules
- warnings: other exports, no return value, and a `ttl` above 0 in a script
  that reads the request (its output is cached for every request through the
  proxy)
- notes: secrets that the script reads but the proxy does not have

The checks can be wrong, because they do not run the script. Errors stop a
save only when the script changed, so a stored script never blocks an edit
of the other fields.

## Test request

Test request sends the request with `fetch` and the credential of the
session. It reads at most 8 MB of the response, so a stream, such as live
video, does not fill memory. A larger body, or a body that fails to read,
shows the status with a notice in place of the body. It shows PNG, JPEG, GIF, WebP, AVIF and BMP
images. It does not show SVG, because an SVG can hold a script that runs in
the origin of Backoffice.

The editor highlights JavaScript, but has no JavaScript diagnostics: the build
leaves out the Monaco TypeScript worker, so `withoutScriptWorker` in
`common/monaco.ts` turns off the features that need it.

## Mock backend

`src/app/mocks/backend/admin.mock.ts` keeps device proxies with their secrets
and answers with `secret_keys`, as the API does.

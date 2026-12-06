# Organisations

A PlaceOS instance can hold several organisations. Each owns domains, zones,
systems, modules, triggers and edges. Partner and management staff can reach
more than one organisation.

## Detection

Backoffice asks `GET /api/engine/v2/organisations/current` once the user is
loaded (`loadOrganisationAccess` in `src/app/common/organisation-access.ts`).

- A 404 means the API is older and has no organisations. Backoffice hides the
  switcher, the Reconciliation tab and the separation status, and sends no
  organisation with requests.
- Otherwise `enforcing` tells whether the API keeps organisations separate.
  The switcher and the Reconciliation tab do not depend on it.

## Switching

The switcher is at the top of the sidebar. It shows only when the user can
reach more than one organisation.

The selection is sent as `organisation_id` on each engine API request and on
the control websocket. `setOrganisation` in `src/app/common/placeos.ts` sets
it, and the `organisation_id` option of the ts-client and realtime client
sends it. Requests made with `fetch` use `withOrganisation` from the same file.

A switch saves the choice under
`BACKOFFICE.organisation.<authority_id>.<user_id>` and reloads Backoffice at the
list of the current section, so no data from the previous organisation
remains.

Without enforcement, "All organisations" sends no selection and lists span
every organisation. With enforcement, no selection means the organisation of
the login domain, so the choice is not offered.

ts-client never adds the selection to a domain update, because there it moves
the domain to that organisation.

## Reconciliation

Admin > Reconciliation shows to administrators with cluster reach: those of
the management partner's staff organisation. The API refuses everyone else.

1. Findings lists unowned resources and references between organisations.
2. Selected findings become operations in a plan: unowned resources are
   claimed, owned ones reassigned (zone trees moved, domains moved).
   Operations can also be added by hand, including organisation merges.
3. Preview shows every change, blocker and access effect. Any change to the
   plan discards it.
4. Apply sends the previewed operations, the digest and an idempotency key.
   A retry uses the same key, so a plan applies once. A 409 means ownership
   changed; preview again.
5. Each applied plan has a receipt at `#/admin/reconciliation/<id>`. The API
   cannot list receipts, so Backoffice keeps the IDs it saw in this browser.

## Mock backend

`src/app/mocks/backend/organisations.mock.ts` gives the user cluster reach
over three organisations. Set these in local storage to change it:

- `BACKOFFICE.mock.tenancy_enforced` to `true` to enforce separation.
- `BACKOFFICE.mock.tenancy_absent` to `true` to act as an API without
  organisations.

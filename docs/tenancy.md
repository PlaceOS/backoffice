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

The switcher is at the bottom of the sidebar, above the user details. It shows
only when the user can reach more than one organisation.

`setOrganisation` in `src/app/common/placeos.ts` sets the selection. The
`organisation_id` option of the ts-client and the realtime client sends it:

- ts-client adds it to each operation that has an `organisation_id` parameter,
  when the call does not give one. A call with `organisation_id: null` sends
  none.
- The realtime client adds it to the control websocket.
- Requests made with `fetch` use `withOrganisation` from the same file.
- The upload service (`@placeos/cloud-uploads`) gets `organisationParams`
  from the same file. It adds them to each PlaceOS uploads request.

The discovery requests (`organisations/current` and the organisation list)
send none, because they describe the login domain.

A switch saves the choice under
`BACKOFFICE.organisation.<authority_id>.<user_id>` and reloads Backoffice. A
resource page reloads at the list of its section, because its item belongs to
the previous organisation. An Admin page reloads at the same path. No data
from the previous organisation remains.

Without enforcement, "All organisations" sends no selection and lists span
every organisation. With enforcement, no selection means the organisation of
the login domain, so the choice is not offered.

ts-client never adds the selection to a domain update. Without enforcement
the parameter moves the domain to that organisation. With enforcement it
selects the organisation of the domain, so `domainUpdateScope` in
`organisation-access.ts` adds it to domain updates only then.

When separation is enforced, a domain delete keeps the org zone of the domain.
The domain list then shows one organisation, so Backoffice cannot find the
domains of other organisations that use the zone tree.

A 404 from `organisations/current` means an older API. If discovery fails
for another reason, or takes longer than 15 seconds, Backoffice loads the
user again, so it does not start in the wrong organisation.

## Reconciliation

Admin > Reconciliation shows to system administrators with cluster reach:
those of the management partner's staff organisation. The API refuses
everyone else.

1. Findings lists unowned resources and references between organisations.
2. Selected findings become operations in a plan: unowned resources are
   claimed, owned ones reassigned (zone trees moved, domains moved).
   Operations can also be added by hand, including organisation merges. A
   domain with no organisation cannot be in a plan, because a domain move
   needs the current organisation.
3. Preview shows every change, blocker and access effect. Any change to the
   plan discards it.
4. Apply sends the previewed operations, the digest and an idempotency key.
   Each preview makes a new key. Apply again on the same preview sends the
   same key, so a plan applies once. A 409 means ownership changed; preview
   again. The plan cannot change while Apply runs.
5. Each applied plan has a receipt at `#/admin/reconciliation/<id>`. The API
   cannot list receipts, so Backoffice keeps the IDs it saw in this browser
   until sign out.

## Mock backend

`src/app/mocks/backend/organisations.mock.ts` gives the user cluster reach
over three organisations. Set these in local storage to change it:

- `BACKOFFICE.mock.tenancy_enforced` to `true` to report that separation is
  enforced. The mock endpoints do not keep organisations separate.
- `BACKOFFICE.mock.tenancy_absent` to `true` to act as an API without
  organisations.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PlaceOS Backoffice is an Angular 22 admin UI for managing PlaceOS building automation systems. It uses standalone components (no NgModules), zoneless change detection with signals, and integrates with PlaceOS backend APIs.

## Commands

```bash
# Development
bun run start                          # Dev server at localhost:4200 with proxy to placeos-dev.aca.im
bun run build                          # Production build

# Testing
bun run test                           # Unit tests (Vitest)
bun run test:ci                        # Unit tests as CI runs them
bunx playwright install --with-deps
bun run e2e                            # Playwright E2E tests (mock backend)
e2e/stack/up.sh                        # Local PlaceOS stack in Docker (https://localhost:9543)
bun run e2e:local                      # Playwright E2E tests against the local stack
e2e/stack/down.sh                      # Stop the stack (--volumes to remove its data)
bun config/sync-ui-mocks.ts            # Copy the mock zones, rooms and users from ../user-interfaces

# Linting
bun run lint                           # ESLint
```

## Tech Stack

- **Framework**: Angular 22 with standalone components and signals
- **Build**: Nx 23 with the Angular application builder (`@angular/build:application`)
- **Testing**: Vitest (Vite 8 + @analogjs/vite-plugin-angular) + Playwright
- **Styling**: Tailwind CSS 4 (legacy `tailwind.config.js` loaded via `@config`) with custom CSS variables
- **Backend**: @placeos/ts-client for PlaceOS REST API integration
- **Real-time**: MQTT for dashboard updates

## Architecture

### Directory Structure

```
src/app/
├── common/           # Shared utilities and services
│   ├── placeos.ts    # PlaceOS API setup (setupPlace())
│   ├── user-state.ts # Current user signals
│   └── async-handler.class.ts # Base class for subscription management
├── ui/               # Shared UI components and guards
│   └── guards/       # authorisedUserGuard, authorisedAdminGuard (functions)
├── overlays/         # Modal/dialog components
└── [features]/       # Feature modules: admin, systems, domains, drivers,
                      # groups, modules, repositories, triggers, users, zones
```

### Feature Module Pattern

Each feature follows this structure:

- `*.routes.ts` - Lazy-loaded feature routing
- `*-state.service.ts` - Feature state management with signals/observables
- Standalone components (the default since Angular 19, so `standalone: true` is not needed)

### Key Patterns

**Signals for State**: UI state uses Angular signals instead of zones

```typescript
public readonly loading = signal(false);
```

**AsyncHandler Base Class**: Components extend this for subscription management

```typescript
export class MyComponent extends AsyncHandler {
  ngOnInit() {
    this.timeout('init', () => {...}, 1000);
    this.interval('poll', () => {...}, 5000);
  }
}
```

**PlaceOS Integration**: API setup via `setupPlace()` in `common/placeos.ts`

## Conventions

- **Selectors**: Components use `app-*` prefix (kebab-case), directives use `app*` (camelCase)
- **Formatting**: 4-space tabs, single quotes (Prettier configured)
- **Tailwind**: Uses `#placeos` as important prefix for specificity
- **Dark mode**: Class-based (`darkMode: 'class'`)

## Build Configuration

- Dev proxy configured in `config/proxy.conf.js` (targets placeos-dev.aca.im). `PLACEOS_DOMAIN` changes the target, `PLACEOS_INSECURE=true` uses plain HTTP, and `PLACEOS_SELF_SIGNED=true` accepts a self-signed certificate (local stack only). The proxy checks TLS certificates by default
- Version info auto-generated to `src/env/version.ts` on postinstall
- Production builds output to `dist/backoffice/browser`
- Releases follow PlaceOS/PlaceOS releases. Do not make `release/*` branches. See `docs/releases.md`
- Organisation switching, separation status and ownership reconciliation are described in `docs/tenancy.md`
- Device proxies (domains, secrets and script checks) are described in `docs/device-proxies.md`

## Notes

- Angular 22 with standalone components and signals
- TypeScript ~6.0
- Supports multiple locales (see `app.locales` in settings)
- Service worker support for PWA functionality (production builds)
- Custom localization support via `public/assets/locale`, **TranslatePipe** and **LocaleService**. `en-AU.json` is the fallback locale
- Do not add Angular Material. Use the controls in `src/app/ui/controls` (form field, select, autocomplete, chip list, tabs, tooltip, spinner, progress bar, dialog close, toasts) and the Angular CDK (dialog, menu, overlay). Their styles are in `src/styles.css`
- Form errors: put `<div error>` in an `app-form-field`. It shows when its `[formField]` or `ngModel` control is touched and invalid
- A `<form>` with only signal forms (no `FormsModule`) has no `NgForm` to stop a native submit. Add `(submit)="$event.preventDefault()"`, or Enter in a field reloads the app
- Give each control a name: a `<label for>` that matches the control `id`, or `aria-labelledby` on an `app-select`. A placeholder is not a name
- Mark a required field with `<span aria-hidden="true">*</span>` in its label. The control gives the required state: signal forms add `required` to native inputs. Add `aria-required="true"` to an `app-select`
- After a failed submit, call `reportInvalidForm(form)` from `common/forms.ts`. It lists the invalid fields and focuses the first one. `submitFormDialog` calls it for you
- Copy with `copyText(text, message)` from `common/clipboard.ts`. It shows an error toast when the copy fails
- A row action button names its row, e.g. `[attr.aria-label]="('COMMON.DELETE' | translate) + ': ' + row.name"`
- Add a `ripple` attribute to an element for a press ripple. Use native `<input type="checkbox">` for checkboxes, with `role="switch"` for a switch
- Motion: each route change is a view transition (styles in `src/styles.css`). Add a `page-transition` attribute to a routed content area to crossfade it. For enter motion use the `animate-fade-in`, `animate-dialog-enter` and `animate-slide-in-up` classes. For exit motion use `animate.leave`. Stop motion that moves or scales for `prefers-reduced-motion`
- For full-height views use `h-dvh` or `100dvh`, not `h-screen` or `100vh`. On mobile, `100vh` is taller than the visible area
- Put `customTooltip` on the button that opens it, not on a wrapper. It sets `aria-expanded` on its host
- Give each `app-tabs` a `label`. It is the name of the tab row
- For a date and time use the `dateTime` pipe or `formatDateTime` from `common/dates.ts`. They follow the app language. For a relative time, such as "3 days ago", use `<app-relative-time [time]="ms" />`. Its tooltip gives the date
- The dark theme is the `theme-dark` class on `body`. `color-scheme` follows it, so native controls and scrollbars match
- Use **IconComponent** for icons. The default icon font is a subset of the icons in the source. After you add icons, run `bun config/icon-subset.ts` (needs `pip install fonttools brotli`). An icon that is not in the subset still shows, but it loads the full 420 KB font
- `src/index.html` has a splash that shows until the app loads. Lighthouse measures its title as the largest contentful paint, so keep the title larger than the content of the first page
- Use `feat/*`, `fix/*`, `perf/*`, or `refactor/*` for branch names

## Code styles

- Use snake_case for variables
- Use camelCase for functions
- Use PascalCase for classes, types and interfaces
- Use kebab-case for file names, directories and CSS selectors(id, class, attribute)
- Use CAPS_CASE for constants

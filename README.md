# mfe-user-journey-admin-chat

Angular user-journey remote scaffolded from the Ngx-Workshop seed-mfe-remote template.

Use Node.js 22 or newer, matching the seeds.

## Development

```sh
npm install
npm run dev:bundle
# Build:
npm run build
# Tests (requires Chrome):
npm test -- --watch=false --browsers=ChromeHeadless
```

## Integration

Register in https://admin.ngx-workshop.io/list-mfe-remotes with name mfe-user-journey-admin-chat, role user-journey, and remote URL https://beta.ngx-workshop.io/remotes/mfe-user-journey-admin-chat/remoteEntry.js.
Use http://localhost:4201/remoteEntry.js for a session-local development override.
Preserved exports: ./Component (default App) and ./Routes (named Routes).
Deployment directory: /opt/mfe-remotes/mfe-user-journey-admin-chat/.
The example client still uses /api/example-crud and the published seed service contracts; replace them when implementing your domain.

## Design-system adoption

The released package `21.0.11` supplies the scoped admin theme, typography and
Material adapters. Standalone bootstrap includes its document theme; federation
shares the package and inherits the admin host's selected family.
This remains the example-document CRUD journey, not learner Chat.

New/Retry, Edit/Delete and Cancel/Create/Save retain their original native
Material controls, disabled/click/type guards and form submission semantics,
with the published button directive and motion disabled. Document activity
uses a noninteractive inline status inside the original metadata chip.
Dialog panels/backdrops use the public overlay markers; busy dismissal,
focus restoration, validation, retry and saved-document identity remain owned
by Material and the existing view models.

The catalog explicitly sets the dialog role, first-tabbable autofocus and focus
restoration. The admin host's pre-existing backdrop-only Material defaults replace
Material's default configuration, otherwise dropping those accessibility options.
This scoped repair restores them for this editor without changing global defaults,
other dialogs, backdrop classes, dimensions or busy-close guards.

The per-open backdrop marker intentionally adopts the released glass policy,
not the host's legacy `blur-backdrop` appearance. Global unmarked/transparent
overlay behavior needs separate host validation; this local repair does not
establish global backdrop parity.

Search fields, progress, metadata chips, dynamic cards and the address JSON
excerpt retain their native structure. The release has no icon-button/form-field
equivalent; static panels/code blocks would change headings or add commands.

## Seed adoption guidance

This is a starting scaffold with inherited example code. Read [seed adoption](docs/seed-adoption.md), [development limitations](docs/development.md), and [integration guidance](WORKSHOP.md). Replace example behavior with your product, adapt tests, and regenerate contracts as needed.

Scaffolding saves seed deployment examples in .ngx-workshop/workflows. Run ngx-workshop deploy . to publish and deploy this project. For services, the CLI updates/pushes Nginx and waits for its deployment to succeed before dispatching service deployment. Configure Actions secrets first; see the CLI deployment guide. Contracts publishing and MFE registration remain separate operations.

# VIORA

Local-first personal finance for Morocco, built in the existing React Native / Expo / TypeScript / Expo Router project. Default ledger currency: MAD. Arabic, French and English. No mandatory account, bank connection, payment, advertising or family-sharing space.

## This implementation stage
- Black/burgundy VI branding, responsive desktop sidebar/mobile tabs, optional onboarding and configurable secondary dashboard cards.
- Profile-isolated versioned persistence; original v1 migration; validation and storage-error recovery.
- Accounts, income/expenses/transfers/refunds/adjustments, historical manual currency conversion, transaction details, receipt attachments, audit and soft-delete recovery.
- Budgets, goals, optional debts, manual recurring bills and in-app reminders.
- Date-range report summaries/charts; selected-section PDF/Excel/CSV export.
- Private JSON profile backup/import, themes, text size, RTL and reduced-motion controls.
- Optional native PIN/SecureStore verifier and biometric app lock. Financial records and backups are **not encrypted** by VIORA.
- Explicitly labeled local-rules VIO assistant, with opt-in profile access; no connected AI model or cloud synchronization.

## Start and verify
Use the OnSpace preview or exported Expo project. Complete/skip the introduction, choose your ledger currency before adding financial data, then add an account and transactions.

Settings → Run financial self-checks runs **36 fixture tests**. They were added but **not executed by this editor**. Compilation, dependency resolution and native/web build status remain unverified.

## Delivery documents
1. [Audit](docs/AUDIT.md)
2. [Full delivery report and limitations](docs/DELIVERY_REPORT.md)
3. [Local schema and calculation contract](docs/DATA_MODEL.md)
4. [QA and build checklist](docs/QA_CHECKLIST.md)

Cloud backup/sync, real VIO AI, scheduled device notifications, native home-screen widgets, encrypted archives and production release certification remain later stages. Native receipt files are not bundled in JSON backups. Web PDF uses the browser print/save-as-PDF flow.

## Existing GitHub repository
https://github.com/reda-mz/VIORA-9bxjnw — branch `main`.

No new repository was created. No commit, push, latest commit hash or remote verification was performed by this editor. Use the existing OnSpace GitHub control to commit/synchronize and verify the remote result. The checkpoint under `checkpoints/` and preserved legacy data are not a Git commit or complete source snapshot.

VIORA - GitHub synchronization test.

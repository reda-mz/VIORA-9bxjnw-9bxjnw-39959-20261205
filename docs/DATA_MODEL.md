# VIORA local data model v2

## Installation envelope
`Workspace { version: 2, revision, activeId, profiles[], legacyProfileId? }`

Each `LocalProfile { id, name, data }` has its own arrays and preferences. No shared family records, invitations or social ownership exist. Switching profiles remounts routes to clear UI/editor/chat state.

## Profile collections
- accounts: manual name, currency, signed integer opening amount, historical opening rate.
- transactions: original integer amount/currency; saved historical rate and integer baseAmount; source account and native accountAmount; optional transfer destination/native destinationAmount; type; date/time; category/notes; receipt metadata/URI; optional bill reference.
- budgets: integer ledger limit, category or `*`, YYYY-MM period, threshold percentage.
- goals: integer ledger target/saved amount and due date.
- debts: ledger amount, owe/owed direction, due date and manual payment entries.
- bills: ledger amount, source account, due date, once/monthly schedule, paid flag, payment records linking actual transactions.
- reminders: title/date, done/enabled flags; in-app only.
- customCategories: name, income/expense kind, constrained icon/color tokens.
- trash: full recoverable transactions.
- audit: timestamp/action/collection/entity ID and optional financial before/after snapshots; receipt blobs are omitted from snapshots.
- settings: device-detected/manual language, ledger/display currency, manual rates, theme, text size, reduced motion, local assistant permissions/name, introduction state, needs and secondary dashboard order.

## Currency contract
All amounts are integer minor units; currently supported currencies all use two decimal places. `exchangeRates[code]` means **1 unit of code = N ledger units**. The ledger currency has rate 1.

Each posting saves its own rate and baseAmount. Updating settings rates cannot change recorded baseAmount, accountAmount or destinationAmount. UI display amounts use the current user-entered display rate. Native account balances and historical ledger valuation are shown distinctly; the ledger valuation is not a live mark-to-market exchange calculation.

The main ledger currency becomes fixed once financial records exist. The display currency can be changed after entering a manual rate. Starting a new profile is the safe way to choose a different ledger currency.

Transfers credit and debit the same saved ledger value; they do not enter income/expense totals. Refunds reduce expenses in their recorded period/category. Adjustments alter balances, not income/expense totals. Savings = recorded income - net expenses. Savings rate = savings / income × 100; undefined when income is zero.

## Persistence and recovery
Current key: `viora.workspace.v2`. Legacy key: `viora.finance.v1`. Invalid v2 recovery copy: `viora.workspace.v2.recovery`.

Read/import validation covers records, currencies, amounts, dates, flags, duplicate IDs, profile ownership by containment and account relationships. Writes are serialized; validation failures retain data and surface an error. Data loss/corruption is not silently converted into a successful empty save.

A profile backup is JSON `{ format: 'viora-profile', version: 2, exportedAt, profileName, data }`. Import validates it and creates a new independent profile. This is a snapshot, not synchronized cloud storage or an encrypted archive.

## Backend status
No PostgreSQL schema, RLS policy, edge function or authentication service has been deployed. Future optional sync must enable OnSpace Cloud and use real authentication/ownership, opt-in upload, version conflict handling and explicit backup recovery. Workspace revision numbers alone do not implement sync conflicts.

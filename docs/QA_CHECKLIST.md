# VIORA QA and release checklist

Status: execution pending. Do not interpret this checklist or the existence of tests as a passing build.

## Automated financial self-checks
1. Open VIORA and skip/complete the introduction.
2. Open Settings → Run financial self-checks.
3. Press the test button. The fixture suite must display **36 / 36** with every row marked PASS.
4. Record the actual result and failures. These tests do not change personal financial data.

## Checks in an exported development environment
- Run `npx tsc --noEmit`.
- Run `npx expo install --check` and `npx expo-doctor`.
- Run `npx expo export --platform web`.
- Build a development Android application using an Expo SDK-compatible dependency set; configure application ID and signing.
- Native biometrics, storage, permissions and file sharing need device testing; preview alone is not proof of release compatibility.

No commands above were executed by this editor.

## Financial scenarios
- Start empty; create MAD cash with opening balance 1,000.00. Monthly income must remain zero.
- Add 500.00 income and 100.00 expense: balance 1,400.00; savings 400.00; rate 80%.
- Transfer 200.00 to another MAD account: combined balance and monthly flows must not change.
- Create EUR account with manual historical opening rate. Post a EUR transaction with saved rate/native amounts; update current rate. Original and ledger posting values must stay unchanged.
- Refund an expense; verify income is unchanged and category expenses decrease.
- Increase/decrease through adjustment; verify only balances change.
- Edit, delete, restart, restore; verify totals, trash and audit.
- Delete a bill payment and repay the same period; restoring the original must be rejected until the replacement is removed.
- Try invalid dates, overprecision, negative expenses, invalid rates, self-transfers and linked-account deletion.
- Test overall/category monthly budgets and refund effects, goal progress/history, debt payment bounds and bill month-end dates.

## Profiles, backups and offline
- Create A and B with different accounts/languages/currencies; verify no financial records cross between them.
- Switch with an open editor/chat and verify stale input does not remain.
- Restart with a chosen profile, theme and text size.
- Export a profile backup; import it into a new profile; existing profiles must not change.
- Reject malformed/oversize backups. Check backup attachment limitations on another device.
- Use a loaded app offline for local CRUD. Reload hosted web while offline separately: no PWA/service-worker guarantee is made.
- Simulate storage quota failure. UI must show not-saved status, retain in-memory data and allow backup/retry.
- Use only one browser tab; cross-tab conflict handling remains a later feature.

## UX / accessibility
Test widths 320, 375, 414, 768, 1024 and 1440, plus phone landscape.
- Sidebar only on desktop; five main mobile tabs; no unintended index tab.
- All forms scroll with keyboard visible; touch targets and error text remain accessible.
- Arabic RTL, French and English; Arabic/Persian monetary input; Latin financial dates/time format.
- 100/115/130% text, screen reader labels, keyboard focus, reduced motion and light/system/dark themes.
- Configurable secondary dashboard order and empty states.

## Exports and native security
- Generated report date range must match headlines, category charts and transaction export rows.
- Export CSV, Excel and PDF with selected sections. Validate amounts in another viewer.
- Web PDF: use the browser’s Save as PDF option. Native: verify actual PDF/XLSX/CSV files via sharing.
- Try formula-like descriptions and HTML-like notes; exports must treat them as data.
- Native PIN setup/confirmation, wrong-PIN cooldown, app background/launch lock and disable with PIN.
- Confirm biometric enrollment/permission/explicit enabling and fallback to PIN.
- Camera/gallery/document denial, cancel, max sizes, invalid file types, receipt persistence/restart.
- Explicit profile financial deletion: records disappear; unreferenced native files are removed only after persistence. Verify other profiles remain intact.
- Treat financial JSON as unencrypted. Do not claim secure erasure of external backups/recovery snapshots.

## GitHub
Use the connected GitHub control for `reda-mz/VIORA-9bxjnw`, `main`. Commit/push only after review; verify actual remote commit and files. No push or latest commit was available in this session.

# Scenario 3 — Codegen Evidence

## Initial Codegen Output
Paste your raw `npm run codegen` output here.

## Changes Made & Why
- Replaced fragile click chains with `InventoryPage.sortBy('lohi')`.
- Added explicit price-order assertion (`expect(prices[0]).toBe(Math.min(...prices))`).
- Added cart badge assertion (`toHaveText('1')`).
- Removed redundant code and avoided `waitForTimeout`.

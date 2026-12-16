# Pozzo Manager (v12)

One installable app ordered **Stock | Sale | Dashboard | Orders | Dispatch** (opening on **Dashboard**) with **pull-down-to-refresh**, **custom 3-tone themes**, and swipe navigation across every page.

- **Stock** (`stock.html`): products with codes like `DUPH-001`, product variants & `Variants` stock balances, purchases with `+ Add variant` splits & known variant buttons, review & edit purchases, return condition inspections, issues, predictive stock & fast-runner alerts, Excel backup/restore, and stock list import.
- **Sale** (`orders.html`): paste-and-read Bengali/English order messages or enter manual orders with catalog search & product-specific variant buttons, green/amber/red stock matching, cash memo PNG/PDF/Share, Steadfast parcel Excel export, and order cancel/return/edit.
- **Dashboard** (`dashboard.html`): home overview with period selector (defaults to **This month**), instantaneous cache-backed loading, live **Stock Value at Cost & Sale**, **Total Items**, clickable **Low Stock** & **Out of Stock** modals, **Sales Value**, **Purchases**, **Gross Profit**, **Other Expenses**, **Net Profit**, and top-10 bestsellers / day-of-week trends.
- **Orders** (`all-orders.html`): full monthly & yearly order browser with status row coloring (**White** Normal, **Sky Blue** Exported, **Lime Green** Dispatched, **Orange** Partial Return/Cancel, **Red** Cancelled), quick edit, cash memo, and direct Steadfast parcel export.
- **Dispatch** (`dispatch.html`): period-scoped order packing queue & Done history (one button per Order ID with item quantities and variants) plus the built-in **Steadfast Label PDF to Excel** sticker converter.

Files to upload to GitHub Pages: `index.html`, `dashboard.html`, `dispatch.html`, `orders.html`, `all-orders.html`, `stock.html`, `manifest.webmanifest`, `sw.js`, `logo.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`, `README.md`.

**Never upload `pozzo-script.txt` to a public GitHub repo.** Paste `pozzo-script.txt` into Google Apps Script because it holds your secret key.

---

## Updating to v12

1. Upload all changed web files (`index.html`, `dashboard.html`, `dispatch.html`, `orders.html`, `all-orders.html`, `stock.html`, `manifest.webmanifest`, `sw.js`, icons, `README.md`) to GitHub and commit.
2. In the Google Apps Script editor, replace the whole script with the updated `pozzo-script.txt`. Keep your secret key on line 1 (`KEY = "..."`) and `"timeZone": "Asia/Dhaka"` in `appsscript.json`.
3. Run **setup** once in the script editor. It automatically upgrades existing sheets (adding cancel/return columns to `Sales` and the `Variants` tab + variant columns on `Products` & `Ledger`) without touching existing rows.
4. Click **Deploy** → **Manage deployments** → pencil icon → **Version: New version** → **Deploy**. The Web app link stays the same.

---

## Changelog (v1 to v12)

### v12
- **Product Variants & Variant Stock:** Added per-product variants (`Variants` tab + `Variants` & `Variant balance` on `Products` + `Variant` column on `Ledger`), bracket syntax import/save (`Snail (Green) 1100`), clickable variant buttons on Order Review & Edit Order, product-specific variant suggestions keyed by Product ID/Name, and Purchase Entry `+ Add variant` quantity splits with clickable known variant buttons.
- **Dispatch Period Count Fix:** Fixed `Packed` and `All` tab badge counts in Dispatch so they respect the active date range (`This month`, `Today`, `Last 7 days`, `Last month`, `Custom`, `All time`).
- **Service Worker Stability Fix:** Removed `controllerchange` auto-reload loops in `index.html` and switched `sw.js` (`pm-v27`) to clean Network-First HTML navigation without continuous refreshing.

### v11
- **Instantaneous Dashboard & Stock Loading:** Single-pass Google Apps Script analytics, non-destructive `pt_*_dirty` cache synchronization, skeleton-first Dashboard rendering, cross-tab stock seeding, and deduplicated background cache warming.

### v10
- **Order Review Smart Matching & Purchase Editor:** Added automatic catalog matching with searchable item dropdowns and Green/Amber/Red stock status indicators after Paste & Read, comma-separated & Bengali phone parsing, single-order parcel export in Order Details, and **Stock → More → Review & Edit Purchases** with typed delete/void confirmation.

### v9
- **Order Status Coloring & Manual Entry:** Added status row colors across Orders (White = Normal, Sky Blue = Exported, Lime Green = Dispatched, Orange = Partial, Red = Cancelled), Edit Order parcel re-export toggle, Sales manual order entry with live catalog picker, bottom-only version footers, and `@page` memo-only print rules.

### v8
- **Universal `DD-Mon-YYYY` Dates & Fast Runners:** Standardized all UI dates and Cash Memo timestamps to `19-Nov-2026` format, added Fast Runners (10-day sales window) & Detailed Low Stock breakdowns, and introduced targeted `dropCache` invalidation.

### v7
- **Instant Dashboard Fallback & Script Compatibility Guard:** Added persistent last-known Dashboard snapshot fallback, backend unknown-action error guard, automatic All Orders fallback for un-redeployed scripts, and mobile logo cache-busting (`?v=19`).

### v6
- **5-Tab Architecture & Custom 3-Tone Themes:** Introduced the dedicated **Orders** tab (`all-orders.html`), merged the **Steadfast Sticker** PDF-to-Excel converter directly into **Dispatch**, added the synchronized **Custom 3-Tone Palette Theme Customizer** (16 light/dark surfaces + custom accents & highlights), and shipped zoomed transparent/maskable PWA launcher icons.

### v5
- **Analytics, Multi-Chunk Cache, Idempotency & Full Order Editing:** Added multi-chunk `CacheService` (>95 KB payloads), Predictive Stock Alerts (<15 days cover), Top 10 Bestsellers & Day-of-Week Trends, Excel Backup & Restore, product merge & stock adjustment, `reqId` / `checkreq` duplicate-save protection, Full Edit Order, and Permanent Delete with gap serial reuse.

### v4
- **Dashboard, Dispatch & Cancel/Return Inspection:** Expanded to 5 pages with pull-down refresh, Dashboard financials (Gross/Net Profit, Stock Value at Cost & Sale, Expense categories), Dispatch packing queue & Packed history, plus Order Cancel and Delayed Condition Return Inspection (`Good` to stock, `Bad` cost loss, or `Split`).

### v3
- **Performance Overhaul & Refreshed Cash Memo:** Consolidated Stock loading into one cached `stockload` call, separated read/write locking with slow-network retry, triggered Cash Memo immediately while stock posts in background, added parcel download confirmation, restored prior cost/price on voided purchases, and introduced the sky-blue/white Cash Memo layout.

### v2
- **Stock Matching & Monthly Rollover:** Added `To check` and `Names` matching for unrecognized item names, automated monthly Sales workbook rollover (`PZ26OCT-001` / `PU26OCT-001`), weighted average cost calculations, ledger-backed balances, and scheduled 9 PM daily low-stock email alerts.

### v1
- **Initial Release:** Launched the installable Pozzo Manager PWA (`Sales`, `Stock`, `Stickers`) connected to Google Sheets via `pozzo-script.txt`, featuring Bengali/English order message parsing, Cash Memo PNG/PDF generation, Steadfast parcel Excel export, product catalog (`DUPH-001`), purchase entry, and offline Steadfast label PDF OCR.

---

## How Order Cancel & Order Return Work

### 1. Cancel Order
- In **Sale** or **Orders**, open any order and tap **Cancel order**:
  - Every deducted product (and variant) is automatically restored into Stock (`Ledger` entry with type `cancel`).
  - Order totals (`Quantity`, `Subtotal`, `Discount`, `Order Total`, `Delivery Charge`, `Advance`) are zeroed and `Status` becomes `Cancelled`.
  - Any pending `To check` rows or open issues on that order are closed, and the order is excluded from future Steadfast parcel files.

### 2. Return Order + Inspect Condition in Stock
- Open an order and tap **Return items…**, choose partial or full return quantities, and optionally record **Delivery charge paid by me (seller)**.
- Saving opens an inspection issue in **Stock → Issues** (returned items do not re-enter sellable stock until inspected):
  - **✓ Good · Back to stock**: Adds returned qty back to sellable stock (`Ledger` entry with type `return`).
  - **✕ Bad · Loss by cost**: Records `qty × unit cost` under `Return Loss (Cost)` without adding back to sellable stock.
  - **Split Good / Bad**: Splits pieces between sellable stock and damaged cost loss.

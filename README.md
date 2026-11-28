# HearthBudget — Household Financial Operating System

An offline-first, zero-external-dependency household financial operating system built for the make.fun **Best Household Budget Site** competition.

## Highlights & Features

- **Zero-Based Budget Envelopes**: Visualizes every dollar assigned to specific household categories (Housing, Utilities, Groceries, Transportation, Healthcare, Dining, Family Activities, Subscriptions, Maintenance).
- **Spending Velocity & Cashflow Pace**: Pure SVG interactive area chart projecting cumulative spending versus linear monthly target pace.
- **50/30/20 Rule Analysis**: Real-time breakdown of Needs, Wants, and Savings/Debt surplus allocation.
- **Recurring Obligations & Subscription Waste Audit**: Tracks bill due dates, payment methods, autopay flags, and provides actionable subscription consolidation insights ($340/yr identified savings).
- **Debt Elimination Engine**: Visual comparison of the **Debt Snowball** (quick momentum wins) vs **Debt Avalanche** (optimal interest savings) strategies with projected debt-free milestone.
- **Protected Emergency Reserve**: Tracks liquid savings goals with milestone progress bars.
- **Verified Transaction Ledger**: Searchable, filterable client-side ledger with category selection and CSV export.
- **100% Offline & Private**: Zero remote CDN requests, zero tracking, persistent local storage.

## Architecture

- Pure ES Modules (`app/main.js`, `app/views.js`, `app/charts.js`, `app/data.js`).
- Pure CSS3 responsive design with custom dark palette.
- Node.js 22+ entrypoint (`main.ts`) bundling the site dossier via vendored `vendor/makefun-frontend.ts`.
- OSI License: Apache-2.0.

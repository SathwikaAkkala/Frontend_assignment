# FinGuard Analytics

Production-grade **Banking Transaction & Fraud Detection Dashboard** built with **Next.js App Router**, **TypeScript (strict)**, **Tailwind CSS**, **Zustand**, and **Jest + React Testing Library**.

## Project Summary

FinGuard Analytics helps risk and operations teams:

- monitor transaction activity in real time-like workflows
- detect suspicious transactions using explainable rules
- review alert history and risk trends through visual dashboards
- drill down into transaction-level risk details quickly

## Core Features

- Dashboard KPI cards:
  - total transactions
  - flagged transactions
  - net balance
- Fraud scoring engine (0-100) with explainable reasons
- Risk level mapping: Low / Medium / High
- Transaction trend and anomaly charts (Recharts)
- Global transaction search + filters (date, amount, status)
- Dynamic transaction detail page (`/transactions/[id]`)
- Alerts page with risk indicators + timeline
- Profile page with analyst/account summary
- API routes for transactions and detail retrieval
- Responsive fintech SaaS UI

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand
- **Charts:** Recharts
- **Testing:** Jest, React Testing Library
- **Linting:** ESLint

## Project Structure

```text
banking-dashboard/
  app/
    api/
      transactions/
        [id]/route.ts
        route.ts
    alerts/
      loading.tsx
      page.tsx
    dashboard/
      loading.tsx
      page.tsx
    profile/
      loading.tsx
      page.tsx
    transactions/
      [id]/page.tsx
      loading.tsx
      page.tsx
    globals.css
    layout.tsx
    page.tsx

  components/
    charts/
      transaction-trend-chart.tsx
    layout/
      dashboard-shell.tsx
      navbar.tsx
      sidebar.tsx
    ui/
      ai-insight-panel.tsx
      empty-state.tsx
      fraud-status-pill.tsx
      metric-card.tsx
      pagination.tsx
      risk-badge.tsx
      transactions-table.tsx

  features/
    alerts/selectors.ts
    dashboard/selectors.ts
    transactions/
      selectors.ts
      transactions-client.tsx

  hooks/
    use-paginated-rows.ts

  store/
    transactions-store.ts

  types/
    transaction.ts

  utils/
    format.ts
    fraud.ts
    mock-data.ts
    server-data.ts

  tests/
    *.test.ts(x)

  .env.example
  eslint.config.mjs
  jest.config.mjs
  next.config.ts
  package.json
  README.md
```

## Architecture Notes

- **Server-first rendering:** App Router pages are server-rendered by default.
- **Client interactivity where needed:** filters, pagination, chart rendering, and store interactions are in client components.
- **Separation of concerns:**
  - `utils/` handles fraud/data logic
  - `components/` handles presentation
  - `features/` contains feature-specific selectors and modules
  - `store/` handles global UI/data state

## Fraud Detection Logic

Fraud risk score is computed using rule-based signals:

- high-value amount over threshold
- rapid transaction velocity in short window
- unusual location vs account pattern
- off-hours activity
- failed transaction penalty

### Score Bands

- `0-44` => Low => Safe
- `45-74` => Medium => Suspicious
- `75-100` => High => Fraudulent

### Environment Config

Use `.env.local`:

```env
NEXT_PUBLIC_FRAUD_AMOUNT_THRESHOLD=5000
```

## API Endpoints

- `GET /api/transactions`
- `GET /api/transactions/[id]`

Supported list query params include:

- `search`
- `dateFrom`
- `dateTo`
- `minAmount`
- `maxAmount`
- `status`
- `page`
- `pageSize`
- `limit`

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Open

```text
http://localhost:3000
```

## Available Scripts

- `npm run dev` - run local development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run ESLint checks
- `npm test` - run test suite
- `npm run test:coverage` - run tests with coverage report

## Testing Strategy

- Unit tests for utility logic (fraud scoring, formatting)
- Component tests for reusable UI modules
- Store tests for filtering and async behavior
- Coverage thresholds configured in Jest

## Accessibility & UX

- semantic tables/headings for readability
- color-coded risk labels for quick scanning
- loading and empty states for robust user flow
- responsive layout for mobile/tablet/desktop

## Deployment Notes

- optimized for Vercel/Node deployment
- use production env variables for thresholds/config
- keep API logic behind typed server utilities for easy backend swap

## Roadmap (Mentor-Ready Enhancements)

- real-time alert streaming (SSE/WebSockets)
- analyst case management workflow
- stronger anomaly baselines and comparative analytics
- API validation hardening with schema validators (e.g., Zod)

## License

For educational and portfolio use.

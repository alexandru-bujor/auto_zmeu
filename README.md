# Auto Zmeu CRM

CRM for an auto repair service — track cars, workers, customer requests, and payouts.

## Sections

| Section | Description |
|---------|-------------|
| **Cars** | Jobs in progress and completed. Mark cars as done or reopen them. |
| **Workers** | Your team — mechanics, painters, electricians, etc. |
| **Statistics** | Overview: cars in shop, revenue, pending requests, remaining payouts. |
| **Requests** | Incoming customer requests — accept, reject, or convert to a job. |
| **Payouts** | Worker salaries: add earnings, avans (advances), and payments. See what's left to pay. |

## Payout logic

For each worker:

```
Remaining = Total earned − Advance payments − Payments already made
```

- **Earnings** — daily, weekly, or monthly amount they made
- **Advance payment** — money paid to the worker before payday
- **Payment** — salary already paid out

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Login

| Email | Password |
|-------|----------|
| `admin@autozmeu.ro` | `admin123` |

## Keyboard shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` / `⌘K` | Command menu |
| `/` | Command menu |

Data is saved in your browser (localStorage) for cars status, requests, and payout entries.

## Live demo

After pushing to `master`, GitHub Actions deploys to:

[https://alexandru-bujor.github.io/auto_zmeu/](https://alexandru-bujor.github.io/auto_zmeu/)

Enable GitHub Pages under **Settings → Pages → Build and deployment → Source: GitHub Actions** if the site does not load after the first deploy.

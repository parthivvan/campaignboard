# CampaignBoard

Marketing campaign management dashboard built with Vue 3, Pinia, Vue Router, PrimeVue, Tailwind, and a mock REST API.

## Stack

- `vue` + `vite`
- `pinia`
- `vue-router`
- `primevue` + `primeicons` + `@primevue/themes`
- `axios`
- `@vueuse/core`
- `vue-draggable-plus`
- `chart.js`
- `tailwindcss`
- `json-server` + `concurrently`

## Features

- Dashboard with KPI cards and campaign table
- Filter bar (status, channel, debounced search)
- Campaign detail page with reactive route-based fetch
- Drag-and-drop prioritizer with optimistic updates
- 3-step campaign creation flow with persistent Pinia form state
- Global analytics view with channel-wise chart
- Toast-based success/error feedback
- Production fallback mock mode (`src/data/mockCampaigns.js`)

## Two-Phase Build

### Phase 1 - Core Foundation

- Project setup + tooling
- Mock API (`db.json`) and API layer (`src/services/api.js`)
- Dashboard layout (sidebar + topbar + routed content)
- Campaign list, filters, table, status badge
- Core stores and composables

### Phase 2 - Feature Completion

- Campaign detail analytics flow
- Drag-and-drop prioritizer
- Multi-step create campaign flow
- Analytics overview + chart
- Route guard hardening for create steps
- User-facing API toasts for key actions

## Run Locally

### 1) Install dependencies

```bash
npm install
```

### 2) Start app + mock API together

```bash
npm run dev
```

This runs:
- Vite app at [http://localhost:5173](http://localhost:5173)
- json-server API at [http://localhost:3001](http://localhost:3001)

### 3) Production build

```bash
npm run build
```

## API Endpoints (json-server)

- `GET /campaigns`
- `GET /campaigns/:id`
- `POST /campaigns`
- `PATCH /campaigns/:id`
- `GET /audiences`

## Project Structure (key paths)

- `src/router/index.js`
- `src/services/api.js`
- `src/stores/`
- `src/composables/`
- `src/layouts/DashboardLayout.vue`
- `src/views/`
- `src/components/`
- `src/data/mockCampaigns.js`
- `db.json`

## Quick QA Checklist

- Dashboard loads campaign list
- Filters update results immediately (search is debounced)
- Clicking a row opens campaign detail
- Prioritizer drag + save updates priorities
- Create flow blocks direct skipping to later steps
- Campaign creation returns to dashboard and shows success toast
- Analytics page shows KPI totals and chart

## Deployment Note

`json-server` is for local development. In production mode, the app can use static mock data from `src/data/mockCampaigns.js`.

# CampaignBoard Build Phases

## Phase 1 - Core Foundation
- Project setup with Vue 3 + Vite + Tailwind + PrimeVue + Pinia + Router
- `json-server` mock API with `db.json`
- API service layer in `src/services/api.js`
- Dashboard shell (`DashboardLayout`, sidebar, topbar)
- Campaign dashboard: KPIs, filters, table, status badge
- Core stores and composables for campaigns and filters

## Phase 2 - Feature Completion
- Campaign detail page with reactive route-based analytics fetch
- Drag-and-drop prioritizer with optimistic priority updates
- 3-step create campaign flow with persistent Pinia form state
- Analytics overview page with channel chart
- Production fallback mock mode via `src/data/mockCampaigns.js`

# CampaignBoard QA Checklist

## Core Flow

- Open `/` and confirm campaigns are visible.
- Verify KPI cards show active, average open rate, and total campaigns.
- Apply status and channel filters and verify table updates.
- Type in search and verify debounced filtering works.
- Click a campaign row and verify detail view loads.

## Prioritizer

- Open `/prioritizer`.
- Drag items to reorder.
- Click `Save Order`.
- Refresh page and verify ordering persists from API data.

## Create Flow

- Open `/create`.
- Try direct `/create/audience` and `/create/schedule` without prior steps; verify redirect to step 1.
- Complete step 1 and 2, then verify step 3 is accessible.
- Submit a new campaign and verify success toast and redirect to dashboard.

## Analytics

- Open `/analytics`.
- Verify total conversions and campaigns by channel chart render.

## Error Handling

- Stop `json-server` process and trigger audience load or save action.
- Verify error toast appears for failed API calls.

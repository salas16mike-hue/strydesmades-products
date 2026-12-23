# Strydesmade Workspace

A browser-local operations app for the six products in the original Strydesmade concept. Start on Overview, open a product and select a record to inspect its inputs or log an action. The original presentation is available under Product concepts.

| Product | Workflow |
| --- | --- |
| PipelineIQ | Rank quotes by days since contact, log a follow-up, or mark a quote won or lost. |
| Strydes EI | Model weighted gross profit from sales, margin and an estimated close rate, then record scenario reviews. |
| SupplyIQ | Compare inventory with demand during lead time and log replenishment reviews. |
| CustomerIQ | Compare spend across two periods, flag declines and record account reviews. |
| OpsIQ | Prioritize exceptions by overdue days and affected orders, then resolve them. |
| Strydes Agents | Approve a suggested handoff from a high-priority record to create a linked OpsIQ task. |

Records start with labeled samples. Changes and the activity history persist in local storage for the current browser and origin. Clear site data to reset. All ranking and handoff rules are deterministic. Approvals create local tasks. Forecasts use the assumptions entered by the operator.

## Run

Use Node 22.12 or newer.

```sh
npm ci
npm run dev
```

Run `node --test tests/core.test.mjs` for the workflow tests and `npm run build` for the production build. The existing GitHub Pages workflow deploys changes pushed to main.

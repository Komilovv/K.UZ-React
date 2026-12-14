K.UZ React — Orders page patch
================================

This ZIP contains only the files to add or replace in the K.UZ React project.
It follows the existing K.UZ React architecture and keeps its React Router,
Redux Toolkit, Axios service-class, MUI, and i18n setup.

Files to add:
- src/app/screens/ordersPage/index.tsx
- src/app/screens/ordersPage/slice.ts
- src/app/screens/ordersPage/selector.ts
- src/css/orders.css

Files to replace:
- src/app/App.tsx
- src/app/store.ts
- src/app/services/OrderService.ts
- src/lib/types/order.ts

Behavior:
- Paused orders: Cancel (DELETE) and Pay (PROCESS)
- In-process orders: Receive (FINISH)
- Finished orders: read-only history
- Fetches each status from GET /order/all
- Updates through POST /order/update
- Uses the productData returned by the K.UZ order aggregation for item names/images.

Installation:
1. Extract this ZIP into the root of your existing K.UZ React folder.
2. Allow the files to merge and replace the listed existing files.
3. Run: npm run build

Notes:
- "Pay" matches Burak's current behavior: it advances the order status to PROCESS.
  It does not collect card details or process an online payment gateway.
- No repository was changed and nothing was pushed.
- The build has not been run against your local project dependencies/environment.

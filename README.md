# OMS backend
Requires Node.js 20+ and MongoDB (local or Atlas).
1. Run `npm install`.
2. Copy `.env.example` to `.env` and set MONGODB_URI, JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD. For Atlas, configure database user and network access.
3. Run `npm run dev` or `npm start`. API defaults to http://localhost:5000/api.
4. The configured admin is created on first startup; changing the password in .env does not reset an existing account.

Demo uses one admin role. Orders start Booked/Pending, production progresses to In Progress and Completed (order Ready) through the Start order and Mark ready actions in Order list, then delivery can be marked there. Active orders may be cancelled. Revenue is booked order value excluding cancellations, not collected payments. Date reports use UTC booking dates, inclusive endpoints. Excel export uses ExcelJS. All business endpoints require a JWT. Replace the example secret and credentials before any shared deployment. No payment processing or inventory management is included.

## Modular architecture
Backend: src/models contains the three Mongoose models. src/modules contains per-feature routes, controllers and services. src/config, middleware, constants and utils hold shared infrastructure.
Existing API paths, schemas and UI are preserved.

## Product catalog
GET /api/products, POST /api/products, PUT /api/products/:id and DELETE /api/products/:id require JWT. PUT accepts the same product fields as POST and retains the existing image when no new image is uploaded. DELETE removes a catalog item, leaving order snapshots intact. POST accepts multipart/form-data fields name, sku, category, price, description and optional image (JPG/PNG/WebP, max 5 MB). Files are stored on the backend filesystem under uploads/products; MongoDB stores metadata and relative image URL. Serve images at /uploads/products/:filename. Back up this directory alongside MongoDB. Image URLs are public for this demo. New orders require productId; the backend uses the catalog price and saves a snapshot. Existing orders remain readable. SKU is unique. No initial products are seeded.

## Payments (Razorpay, Node.js 22 recommended)
Fill the included `.env` with MongoDB, JWT, admin and Razorpay test credentials. Gateway secrets are never sent to the browser. Offline bookings remain available without gateway credentials. Set automatic capture in Razorpay. Register a public HTTPS webhook at `/api/payments/webhook`, enable `payment.captured`, and set the same independent webhook secret in `.env`. The API verifies the checkout signature and fetches payment status, amount and currency before marking paid. Refresh payment reconciles a missed callback. A closed or failed checkout stays pending and can be retried using the same gateway order. Paid or gateway-initialized orders cannot be cancelled in this demo; refunds and reconciliation of cancelled gateway orders are not implemented. Use test mode before live deployment. Offline payments are staff-recorded and require a receipt/bank reference. Existing orders default to offline/unpaid; historical product descriptions are not reconstructed. Dashboard booked value is not actual collected revenue. All date grouping is UTC.

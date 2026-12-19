# Teme Upholstery Order Management

Bilingual (English and Amharic) order and expense workspace for Teme Upholstery officers.

## Run locally

1. Configure the backend environment with `MONGO_URI`, `JWT_SECRET`, `ADMIN_SECRET_KEY`, and the Cloudinary credentials used for order photos.
2. Start the API from `backend` with `npm install` and `npm run dev`.
3. Start this frontend with `npm install` and `npm run dev`. By default it calls `http://localhost:5000`; set `VITE_API_URL` if the API runs elsewhere.
4. Create an officer account with a name, phone number, password, and the shared admin registration secret.

Each officer sees their own orders and expenses. Records retain the officer who created them, and admin-role accounts can access all records.

The overview's net income is recorded payments received (advance and final payments) minus recorded expenses. Officers choose cash or bank transfer for each payment; unpaid balances remain outstanding when finishing an order.

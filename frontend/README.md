# Teme Upholstery Order Management

Bilingual (English and Amharic) order and expense workspace for Teme Upholstery officers.

## Run locally

1. Configure the backend environment with `MONGO_URI`, `JWT_SECRET`, `ADMIN_SECRET_KEY`, `MAIN_ADMIN_SECRET_KEY`, and the Cloudinary credentials used for order photos.
2. Start the API from `backend` with `npm install` and `npm run dev`.
3. Start this frontend with `npm install` and `npm run dev`. By default it calls `http://localhost:5000`; set `VITE_API_URL` if the API runs elsewhere.
4. Create an officer account with a name, phone number, password, and the officer registration secret.
5. Open `/admin` to sign in or create the separate main administrator account with `MAIN_ADMIN_SECRET_KEY`.

Each officer sees their own orders and expenses. Main administrators can review all officers, orders, and expenses from `/admin`; records retain the officer who created them.

The overview's net income is recorded payments received (advance and final payments) minus recorded expenses. Officers choose cash or bank transfer for each payment; the completion form recalculates and displays the remaining amount due after any advance, and unpaid balances remain outstanding.

# StyleHub Admin

A clean, production-flavoured MERN demo of a fashion e-commerce platform, built to showcase full-stack fundamentals for a portfolio. It ships a responsive customer-facing storefront **and** a JWT-protected admin dashboard on top of a well-structured REST API.

> Stack: **MongoDB · Express · React (Vite) · Node.js · Tailwind CSS · JWT**

---

## Features

**Storefront**
- Landing page with hero, featured products, and category tiles
- Product listing with live search, category and price filters, and pagination
- Product detail page with image gallery, quantity picker, add-to-cart, and customer reviews
- Star ratings on product cards and a full review list + post-review form on each detail page
- Cart with quantity controls, shipping logic, and checkout that posts to the API
- Login / register with JWT-backed sessions persisted to localStorage
- Responsive (mobile + desktop) with a polished Tailwind design system

**Admin dashboard (`/dashboard`, admin-only)**
- Overview with live stats (total products, orders, users, revenue)
- Product CRUD — create, edit, delete, mark featured, manage stock
- Simple image upload (files → base64 data URLs) plus URL input
- Order list showing all placed orders with status badges
- Sidebar + main-content layout, guarded by a `ProtectedRoute`

**Backend**
- REST API with controllers / routes / models / middleware separation
- JWT auth with `protect` and `adminOnly` middleware
- Role-based access control (`user` vs `admin`)
- Async error handling and consistent JSON error shape
- Seed script with demo admin, customer, and 12 products

---

## Folder structure

```
style-hub/
├── README.md
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js
│       ├── config/db.js
│       ├── models/        (User, Product, Order)
│       ├── controllers/   (auth, product, order)
│       ├── middleware/    (auth, errorHandler)
│       ├── routes/        (auth, product, order)
│       ├── utils/generateToken.js
│       └── seed.js
└── frontend/
    ├── package.json
    ├── vite.config.js      (proxies /api → http://localhost:5000)
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── api/axios.js
        ├── context/        (AuthContext, CartContext)
        ├── components/
        │   ├── common/     (Navbar, Footer, Loader, ProtectedRoute)
        │   ├── home/       (Hero, Categories, FeaturedProducts)
        │   ├── products/   (ProductCard, ProductFilters)
        │   └── dashboard/  (Sidebar, StatCard, ProductForm)
        └── pages/
            ├── Home.jsx, Products.jsx, ProductDetail.jsx
            ├── Cart.jsx, Login.jsx, Register.jsx, NotFound.jsx
            └── dashboard/  (DashboardLayout, Overview, ManageProducts,
                             AddProduct, EditProduct, Orders)
```

---

## Prerequisites

- **Node.js 18+**
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` — or a MongoDB Atlas connection string

---

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env      # then edit .env (MONGO_URI, JWT_SECRET)
npm install
npm run seed              # creates demo admin, customer, and products
npm run dev               # starts the API on http://localhost:5000
```

Environment variables (`backend/.env`):

| Variable         | Purpose                                             |
|------------------|-----------------------------------------------------|
| `PORT`           | API port (default 5000)                             |
| `MONGO_URI`      | MongoDB connection string                           |
| `JWT_SECRET`     | Long random string used to sign JWTs                |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`)                          |
| `CLIENT_ORIGIN`  | Allowed CORS origin (default `http://localhost:5173`) |

### 2. Frontend

```bash
cd frontend
cp .env.example .env      # optional — defaults to the Vite /api proxy
npm install
npm run dev               # starts the app on http://localhost:5173
```

Open <http://localhost:5173> in your browser.

---

## Demo credentials

After running `npm run seed` in `backend/`:

- **Admin** — `admin@stylehub.com` / `admin123`  → can access `/dashboard`
- **Customer** — `jane@stylehub.com` / `user1234` → regular user

The login page is pre-filled with the admin credentials for quick demo access.

---

## API reference

All non-public endpoints require an `Authorization: Bearer <jwt>` header.

| Method | Endpoint                    | Access | Description                                |
|--------|-----------------------------|--------|--------------------------------------------|
| POST   | `/api/auth/register`        | Public | Register a new user                        |
| POST   | `/api/auth/login`           | Public | Log in and receive a JWT                   |
| GET    | `/api/auth/me`              | Auth   | Current user (used to rehydrate session)   |
| GET    | `/api/products`             | Public | List products — `search`, `category`, `minPrice`, `maxPrice`, `page`, `limit`, `featured` |
| GET    | `/api/products/:id`         | Public | Product detail                             |
| POST   | `/api/products`             | Admin  | Create product                             |
| PUT    | `/api/products/:id`         | Admin  | Update product                             |
| DELETE | `/api/products/:id`         | Admin  | Delete product                             |
| GET    | `/api/products/meta/stats`  | Admin  | Product stats (dashboard)                  |
| GET    | `/api/products/:id/reviews` | Public | List reviews for a product (newest first)  |
| POST   | `/api/products/:id/reviews` | Auth   | Create / update your review — `{ rating, comment }` |
| GET    | `/api/orders`               | Auth   | List orders (admins see all, users see own)|
| POST   | `/api/orders`               | Auth   | Place an order                             |
| GET    | `/api/orders/meta/stats`    | Admin  | Order + user + revenue stats               |

---

## Design notes

- **Client-side cart.** Kept in `CartContext` + localStorage so the app works without auth, then converted to an `Order` by the API on checkout. The server recomputes prices to avoid trusting the client.
- **JWT carries the role.** The `adminOnly` middleware reads it from the verified token, avoiding a DB round-trip on every admin call. `protect` still validates that the user exists in Mongo — so disabling/deleting a user invalidates their token on the next request.
- **Vite dev proxy.** `vite.config.js` proxies `/api` to `localhost:5000`, so you don't need to configure CORS for local dev and the frontend code never needs to know where the API lives.
- **Image "upload".** The admin form accepts files and encodes them as base64 data URLs — sufficient for a demo without a storage backend. In production you'd swap this for S3 / Cloudinary pre-signed uploads.
- **Search.** A simple case-insensitive regex on `name`. The `Product` schema also defines a text index so upgrading to `$text` search is a one-line change.

---

## Scripts

Backend (`/backend`):

- `npm run dev` — start API with nodemon
- `npm start` — start API without nodemon
- `npm run seed` — wipe and reseed the database

Frontend (`/frontend`):

- `npm run dev` — start the Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build

---

## Roadmap

If you want to extend the demo, the obvious next steps are: Stripe checkout, real image uploads to S3/Cloudinary, order status updates from the dashboard, product variants (size/color), and server-side tests. The code is organised to make each of these easy drop-ins.

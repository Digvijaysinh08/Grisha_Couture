# Grisha Couture — Full Stack MERN Website

A single project folder containing the **Backend** (Node/Express/MongoDB API), **Frontend** (public website), and **Admin** (management dashboard). Frontend and Admin are both connected to the same Backend API, so all content (products, categories, blog posts, testimonials, inquiries) is fetched and displayed dynamically from MongoDB.

```
grisha-couture/
├── backend/     Express + MongoDB REST API
├── frontend/    React + Vite public website
└── admin/       React + Vite admin dashboard
```

This is the **Core MVP** build: Products, Categories, Blog, Inquiries, Testimonials, JWT-based Admin auth, and full CRUD — connected end-to-end. AI features, wishlist/compare, multi-currency, PDF catalogue, etc. from the original spec are not yet implemented; the architecture (Mongoose models, REST routes, React Query hooks) is set up so they can be added incrementally.

---

## 1. Prerequisites

- Node.js 18+
- A MongoDB Atlas cluster (connection string)
- A Cloudinary account (cloud name, API key, API secret) — for image uploads
- An SMTP account for email notifications (e.g. Gmail App Password, SendGrid, etc.)

## 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and fill in your real values:

- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` — any long random string (e.g. `openssl rand -hex 32`)
- `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`
- `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `EMAIL_FROM` / `NOTIFY_EMAIL`
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` — credentials for your first admin login

Create your first admin user (run once):

```bash
npm run seed:admin
```

Start the API (development, with auto-reload):

```bash
npm run dev
```

The API runs at `http://localhost:5000/api`. Check `http://localhost:5000/api/health` to confirm it's running.

## 3. Frontend Setup (public website)

```bash
cd frontend
npm install
cp .env.example .env
```

`frontend/.env` just needs the API URL (already correct for local dev):

```
VITE_API_URL=http://localhost:5000/api
```

Run it:

```bash
npm run dev
```

Visit `http://localhost:5173`.

## 4. Admin Setup (dashboard)

```bash
cd admin
npm install
cp .env.example .env
```

```
VITE_API_URL=http://localhost:5000/api
```

Run it:

```bash
npm run dev
```

Visit `http://localhost:5174/login` and sign in with the `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` you set in the backend `.env`.

## 5. How data flows

- Admin creates/edits Categories, Products, Blog posts, Testimonials → saved to MongoDB via the Backend API, images uploaded to Cloudinary.
- Frontend fetches all of this live via React Query from the same Backend API — nothing is hardcoded.
- Visitors submitting the Contact / Quote form on the Frontend create an `Inquiry` in MongoDB and trigger an email notification to `NOTIFY_EMAIL`; these show up in the Admin's Inquiries page in real time.

## 6. Deployment notes

- **Backend → Render**: set the same environment variables from `backend/.env` in Render's dashboard (never commit `.env`). Set `CLIENT_URL` and `ADMIN_URL` to your deployed frontend/admin URLs so CORS allows them.
- **Frontend & Admin → Vercel**: set `VITE_API_URL` to your deployed backend URL in each project's Vercel environment variables.
- **Database → MongoDB Atlas**: whitelist your Render backend's IP (or use `0.0.0.0/0` while testing).

## 7. What's included vs. what's next

**Included (working end-to-end):**
- JWT admin authentication, protected admin routes
- Categories, Products (multi-image upload via Cloudinary, filters/search/sort/pagination), Blog, Testimonials — full CRUD
- Public inquiry/quote form with email notification + admin inquiry management
- Dashboard with live stats
- Security basics: Helmet, rate limiting, CORS allowlist, input validation, password hashing
- Responsive, premium-styled frontend (Tailwind, Framer Motion) with SEO-friendly per-page titles/meta

**Not yet built (from the original spec) — happy to add next:**
- AI search/chatbot/recommendations
- 360° product viewer, downloadable PDF catalogue
- Wishlist, compare products, recently viewed, currency/language selectors, dark mode
- Full schema.org structured data, sitemap.xml/robots.txt generation
- Order management (this is an inquiry-based B2B site, not e-commerce checkout)

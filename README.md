# Kesar Kreation Threads

E-commerce site for handcrafted embroidered cotton canvas cushion covers (UK wholesale).

## Project Structure

The frontend and backend are now separated into their own directories:

```
e commerce/
├── package.json            # Root: orchestrates both frontend and backend
├── vercel.json             # Vercel deployment config (frontend build)
├── README.md
├── frontend/               # React + Vite frontend (port 3000)
│   ├── package.json
│   ├── vite.config.js      # Proxies /api to http://localhost:5000
│   ├── index.html
│   └── src/
│       ├── main.jsx        # React entry point
│       ├── App.jsx         # App shell with routing
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── hooks/
│       ├── services/
│       ├── styles/
│       └── assets/
└── backend/                # Express + MongoDB API (port 5000)
    ├── package.json
    ├── .env                # Environment variables (PORT, MONGODB_URI, JWT_SECRET)
    └── src/
        ├── server.js       # Express app entry point
        ├── config/
        ├── controllers/
        ├── models/
        ├── routes/
        ├── middleware/
        └── utils/
```

## Getting Started

### 1. Install all dependencies

```bash
npm run install:all
```

### 2. Run both frontend and backend together (development)

```bash
npm run dev
```

This starts:
- **Backend API** on `http://localhost:5000` (watch mode)
- **Frontend dev server** on `http://localhost:3000` (Vite, proxies `/api` to backend)

### 3. Run individually

```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

### 4. Build frontend for production

```bash
npm run build
```

Output: `frontend/dist/`

### 5. Start backend in production

```bash
npm start
```

## API Endpoints

- `GET /api/health` — health check
- `GET /api/products` — list products
- `POST /api/cart` — cart operations
- `POST /api/orders` — place orders
- `POST /api/enquiries` — wholesale enquiry form
- `POST /api/auth` — authentication

## Notes

- The old root-level `index.html`, `src/`, `public/`, and `server/` directories were duplicates of the frontend/backend code and have been removed to avoid confusion.
- The frontend (`frontend/`) uses React Router for client-side routing, so Vercel rewrites all unmatched routes to `/index.html`.
- Ensure MongoDB is running locally (`mongodb://localhost:27017`) or update `backend/.env` with your connection string.
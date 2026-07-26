# Deepak Bhavsar — Portfolio v2

A modern, lead-generating personal portfolio positioning Deepak Bhavsar as a **Blockchain & GenAI Engineer**. Built as an award-worthy, kinetic single-page site with a MongoDB-backed blog and a protected admin panel.

> Blockchain & GenAI Engineer — 6+ years building enterprise-grade distributed systems and LLM applications.

## ✨ Features

- **Kinetic hero** with masked line-by-line reveal, animated particle network, availability badge and dual CTAs
- **About** with animated stat counters + numbered manifesto chapters
- **Case studies** (4) with deep-dive dialogs (Problem → Approach → Tech Stack → Impact)
- **Services**, **Skills** bento grid, **Selected Projects** (with GitHub links), **Achievements** + testimonial
- **Contact form** → stored in MongoDB + email notification via **Resend** (with honeypot spam trap)
- **Resume** download
- **Blog** — MongoDB-backed, tag filtering, markdown rendering, SEO meta / robots.txt / sitemap.xml
- **Admin panel** (`/admin`) — JWT auth, create/edit/delete posts, contact inbox

## 🧱 Tech Stack

| Layer     | Tech                                                        |
|-----------|-------------------------------------------------------------|
| Frontend  | React, Tailwind CSS, Framer Motion, Lenis (smooth scroll)   |
| Backend   | FastAPI, Motor (async MongoDB)                              |
| Database  | MongoDB                                                     |
| Email     | Resend                                                      |
| Auth      | JWT (Bearer) + bcrypt                                       |

**Design system:** "Stark Swiss Editorial" — bone-white base, Electric Cobalt accent, Cabinet Grotesk / Satoshi / JetBrains Mono.

## 📁 Structure

```
/app
├── backend/            # FastAPI app
│   ├── server.py       # API: auth, blog CRUD, contact, startup seeding
│   ├── requirements.txt
│   └── .env            # (not committed) see .env.example
└── frontend/           # React app
    ├── src/
    │   ├── pages/      # Home, BlogList, BlogPost, AdminLogin, AdminDashboard
    │   ├── components/ # sections/, ui/ (shadcn), Navbar, Footer
    │   ├── data/       # static content
    │   ├── lib/        # api client, markdown renderer
    │   └── context/    # AuthContext
    └── .env            # (not committed) see .env.example
```

## 🚀 Local Setup

### Prerequisites
- Node.js + Yarn, Python 3.11+, MongoDB running locally

### Backend
```bash
cd backend
cp .env.example .env      # fill in real values
pip install -r requirements.txt
# started via supervisor on 0.0.0.0:8001 in this environment
```

### Frontend
```bash
cd frontend
cp .env.example .env      # set REACT_APP_BACKEND_URL
yarn install
yarn start
```

## 🔑 Environment Variables

**Backend (`backend/.env`)**
- `MONGO_URL`, `DB_NAME` — MongoDB connection
- `JWT_SECRET` — random 64-char hex for signing tokens
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` — seeded admin account
- `RESEND_API_KEY`, `SENDER_EMAIL`, `CONTACT_NOTIFY_EMAIL` — contact email delivery

**Frontend (`frontend/.env`)**
- `REACT_APP_BACKEND_URL` — base URL of the backend (all API calls prefixed with `/api`)

> ⚠️ `.env` files are git-ignored. Never commit real secrets — use `.env.example` as the template.

## 📡 API Overview

All routes are prefixed with `/api`.

| Method | Endpoint                     | Auth  | Description                        |
|--------|------------------------------|-------|------------------------------------|
| POST   | `/auth/login`                | —     | Returns JWT access token           |
| GET    | `/auth/me`                   | Admin | Current admin                      |
| POST   | `/contact`                   | —     | Submit inquiry (stores + emails)   |
| GET    | `/contact/submissions`       | Admin | List submissions                   |
| GET    | `/blog/posts`                | —     | Published posts (`?tag=`)          |
| GET    | `/blog/tags`                 | —     | Distinct tags                      |
| GET    | `/blog/posts/{slug}`         | —     | Single post                        |
| GET    | `/blog/admin/posts`          | Admin | All posts (incl. drafts)           |
| POST   | `/blog/posts`                | Admin | Create post                        |
| PUT    | `/blog/posts/{id}`           | Admin | Update post                        |
| DELETE | `/blog/posts/{id}`           | Admin | Delete post                        |

## 🔐 Admin

Visit `/admin` and sign in with the credentials from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. The admin user is seeded idempotently on backend startup.

---

Built with FastAPI · React · MongoDB.

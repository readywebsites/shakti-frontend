# Shakti Corporation – Full-Stack 3D Real Estate Platform

A luxury 3D architectural web experience for **Shakti Corporation** (*We Make Land Matter*), powered by **React + Vite + Three.js / React Three Fiber + GSAP + Lenis** on the frontend and **Django 5.2 LTS + Django REST Framework + PostgreSQL** on the backend.

---

## 1. Local Development Setup

### Backend (Django)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # Set DB_ENGINE=sqlite3 for quick local dev, or configure PostgreSQL
python manage.py makemigrations
python manage.py migrate
python manage.py seed_shakti_data
python manage.py createsuperuser
python manage.py runserver
```

### Frontend (React + Vite)
```bash
cp .env.example .env   # Set VITE_API_BASE_URL=http://localhost:8000
npm install
npm run dev
```

---

## 2. REST API Endpoints (`/api/v1/`)

- **Auth**: `/api/v1/auth/login/`, `/api/v1/auth/refresh/`, `/api/v1/auth/logout/`, `/api/v1/auth/me/`, `/api/v1/auth/change-password/`, `/api/v1/auth/users/`
- **Dashboard**: `/api/v1/dashboard/`
- **Projects**: `/api/v1/projects/` (CRUD, filtering by `status`, `category`, `region`, `is_featured`, search, pagination)
- **Enquiries**: `/api/v1/enquiries/` (Public `POST`, Admin list/filter/status update, `/api/v1/enquiries/export-csv/`)
- **Testimonials**: `/api/v1/testimonials/`
- **Company**: `/api/v1/company/`, `/api/v1/company/profile/`, `/api/v1/company/leadership/`, `/api/v1/company/milestones/`
- **Media Library**: `/api/v1/media/`
- **SEO**: `/api/v1/seo/`

---

## 3. Ubuntu 24.04 Production Deployment

1. **PostgreSQL**: Create database `shakti_corp_db` and user `shakti_admin`, then set `DB_ENGINE=postgresql`, `DEBUG=False`, and `ALLOWED_HOSTS` in `backend/.env`.
2. **Static & Media**: Run `python manage.py collectstatic --noinput` and `python manage.py migrate`.
3. **Gunicorn + systemd**:
   Run Gunicorn bound to `unix:/run/gunicorn-shakti.sock` with `config.wsgi:application`.
4. **Nginx**: Proxy `/api/` and `/admin/` to the Gunicorn socket, serve `/static/` and `/media/` directly, and serve the Vite `dist/` build for `/`.

# Ronit Prasad — Portfolio Backend (Django REST Framework)

Modular Python / Django REST Framework backend connected to PostgreSQL (`Personal_Biography`), designed specifically for the existing React portfolio frontend.

## Architecture Overview

```text
backend/
├── config/                  # Django project settings, root URLs, WSGI/ASGI
├── apps/
│   ├── common/              # Shared file validators & Admin image preview helper
│   ├── profile/             # Personal info, About summary, avatar, resume URL
│   ├── education/           # Degree, specialization, university, CGPA, semesters JSON
│   ├── skills/              # Tools & core skills (filtering + ordering)
│   ├── projects/            # DA projects & BA case studies + image upload
│   ├── certificates/        # Certifications & achievements + image/PDF upload
│   ├── experience/          # Internships & experience records
│   ├── social_links/        # LinkedIn, GitHub, and other profile links
│   └── contact/             # POST-only validated contact form + honeypot + throttle
├── media/
│   ├── profile/             # Uploaded profile photos
│   ├── projects/            # Uploaded project thumbnails
│   └── certificates/        # Uploaded certificate images/PDFs
├── static/
├── .env                     # Local environment config (gitignored — do not commit)
├── .env.example             # Safe template for environment variables
├── manage.py
└── requirements.txt
```

## Tech Stack

- **Python 3.11+**
- **Django 5.x**
- **Django REST Framework**
- **PostgreSQL** (`psycopg2-binary`)
- **django-cors-headers**
- **python-dotenv**
- **Pillow** (image upload validation)
- **drf-spectacular** (OpenAPI schema & Swagger UI)

## Step-by-Step Setup (Windows)

### 1. Open terminal in `backend/` and activate virtual environment

```bash
cd backend
python -m venv venv
venv\Scripts\activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure `.env`

Copy `.env.example` to `.env` (already created locally for you) and replace `DB_PASSWORD` with your real PostgreSQL password:

```env
SECRET_KEY=your-strong-random-secret-key
DEBUG=True
DB_NAME=Personal_Biography
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_HOST=localhost
DB_PORT=5432
FRONTEND_URL=http://localhost:5173
```

### 4. Inspect your existing PostgreSQL schema BEFORE migrating

Before running `migrate`, inspect whether any tables already exist inside `Personl_Biography` so nothing is overwritten or duplicated:

```bash
psql -U postgres -d Personal_Biography -c "\dt"
```

All Django models map directly to your existing table names (`profile`, `education`, `skills`, `projects`, `certificates`, `experience`, `social_links`, `contact_messages`).

### 5. Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create an admin superuser

```bash
python manage.py createsuperuser
```

### 7. Start the Django server

```bash
python manage.py runserver
```

Server starts at: `http://127.0.0.1:8000/`

## API Endpoints (`/api/v1/`)

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/v1/profile/` | `GET` | Active profile info, tagline, About summary, image & resume URL |
| `/api/v1/education/` | `GET` | Visible education entries (ordered) |
| `/api/v1/skills/` | `GET` | Tools & core skills (`?item_type=tool\|skill`, `?category=...`, `?ordering=...`) |
| `/api/v1/projects/` | `GET` | Visible projects (`?project_type=...`, `?category=...`, `?featured=true`) |
| `/api/v1/projects/<id>/` | `GET` | Single project detail with absolute image URL |
| `/api/v1/certificates/` | `GET` | Certificates & achievements (`?type=certificate\|achievement`) |
| `/api/v1/experience/` | `GET` | Visible experience & internship entries |
| `/api/v1/social-links/` | `GET` | Visible social links (LinkedIn, GitHub, etc.) |
| `/api/v1/contact/` | `POST` | Submit contact message (validated, honeypot-protected, 5/hr throttle) |

> Private contact messages are **never** exposed via public `GET`. Review them inside Django Admin.

## Swagger API Documentation

- **Swagger UI**: `http://127.0.0.1:8000/api/docs/`
- **OpenAPI Schema**: `http://127.0.0.1:8000/api/schema/`

## Managing Portfolio Data & Uploading Images (Django Admin)

1. Open `http://127.0.0.1:8000/admin/` and log in with your superuser account.
2. Under **Projects & Case Studies → Add Project**, fill in the title, category, description, and choose a JPG/PNG/WEBP image (max **5 MB**) directly from your laptop.
3. GitHub URL and Live URL are completely optional.
4. Django saves the file inside `backend/media/projects/` and stores **only the file path** in PostgreSQL (never binary/Base64).
5. The API automatically returns a full URL such as `http://127.0.0.1:8000/media/projects/my-image.png`.
6. Same workflow applies for **Profile** images (`media/profile/`) and **Certificates** images/PDFs (`media/certificates/`).

## Connecting the React Frontend

At the project root (`e:\Personal_Biography`), set:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

In `.env` (see `.env.example`), the React service layer (`src/services/apiConfig.js` and `src/services/portfolioService.js`) reads `VITE_API_BASE_URL` automatically and connects cleanly to Django while keeping graceful local fallbacks if the backend server is offline.

## Running Automated Tests

To run tests safely **without** touching PostgreSQL `Personal_Biography`:

```bash
set USE_SQLITE_FOR_TESTS=True
python manage.py test
```

## Common Errors & Solutions

- **`OperationalError: password authentication failed`**: Update `DB_PASSWORD` inside `backend/.env` with your real PostgreSQL password.
- **`database "Personal_Biography" does not exist`**: Double-check the exact spelling in pgAdmin/psql (`Personal_Biography`).
- **CORS blocked in browser**: Ensure `FRONTEND_URL` / `CORS_ALLOWED_ORIGINS` in `backend/.env` matches the exact Vite URL (`http://localhost:5173` or `http://127.0.0.1:4173`).
- **Images not showing**: Confirm `DEBUG=True` in local development so Django serves `/media/` URLs.

# Somsuite Backend (Django + PostgreSQL)

Replacement API for the former Go service. It powers:

- the dashboard at `/dashboard` (CMS API), and
- the client portal (portal API under `/api`).

The wire format matches what the frontend already expects: **camelCase JSON**,
JWT bearer tokens, and errors shaped as `{"error": "..."}`.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Django 6 + Django REST Framework |
| Database | PostgreSQL (SQLite escape hatch for tests) |
| Auth | SimpleJWT (email + password) |
| Docs/PDF | reportlab |
| Serving | Gunicorn + WhiteNoise |

## Quick start (local, SQLite)

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

USE_SQLITE=1 .venv/bin/python manage.py migrate
USE_SQLITE=1 .venv/bin/python manage.py bootstrap_cms   # admin@somsuite.local / Admin@12345
USE_SQLITE=1 .venv/bin/python manage.py seed_demo       # demo CMS + portal data
USE_SQLITE=1 .venv/bin/python manage.py runserver 8000
```

The API is now at `http://localhost:8000`. Health check:
`GET http://localhost:8000/health/`.

## Quick start (local, PostgreSQL)

```bash
createdb somsuite
cp .env.example .env        # adjust credentials if needed
.venv/bin/python manage.py migrate
.venv/bin/python manage.py bootstrap_cms
.venv/bin/python manage.py seed_demo
.venv/bin/python manage.py runserver 8000
```

## Quick start (Docker Compose)

```bash
cd backend
cp .env.example .env
docker compose up --build -d
docker compose --profile demo run --rm seed
```

- API: `http://localhost:8000`
- PostgreSQL: `localhost:5432`
- Media uploads are persisted in the `media` Docker volume.

## Configuration

All settings are environment driven. See [`.env.example`](.env.example).
Both `backend/.env` and the repository root `.env` are loaded (backend wins).

Important variables:

| Variable | Purpose |
| --- | --- |
| `DJANGO_SECRET_KEY` | Required when `DJANGO_DEBUG=0` |
| `DATABASE_URL` | `postgresql://user:pass@host:5432/db` |
| `USE_SQLITE=1` | Use SQLite instead of PostgreSQL (tests/local) |
| `CMS_JWT_SECRET` | Optional dedicated JWT signing key |
| `CORS_ORIGINS` | Comma-separated allowed frontend origins |
| `MINIO_*` | Image storage; see below |
| `NOTIFY_EMAIL` | Where public enquiries are emailed |
| `SMTP_*` | SMTP credentials; without them email prints to console |

## Uploaded images (MinIO)

Images uploaded in the dashboard go to MinIO when `MINIO_ENDPOINT` is set, otherwise to
`backend/media`. The bucket is private: files are read through `/public/files/<key>`, and the
website stores that path without a domain, so moving to another server does not break images.

- `docker compose up` starts MinIO. Set `MINIO_SECRET_KEY` in `backend/.env` first.
- For a MinIO you already run, set `MINIO_ENDPOINT` (e.g. `https://s3.example.com`),
  `MINIO_ACCESS_KEY`, `MINIO_SECRET_KEY` and `MINIO_BUCKET`.
- `python manage.py setup_storage` creates the bucket and copies images already in
  `backend/media` into it. Compose runs it on every start; it is safe to repeat.

## Authentication

Login with `email` + `password`; the response is `{ "token": "...", "user": {...} }`.
Send the token on every protected request:

```http
Authorization: Bearer <token>
```

CMS logins require the `ADMIN` or `STAFF` role. Portal logins accept `CLIENT`
accounts linked to a `Client`. The last issued token stays valid until it
expires (`JWT_ACCESS_DAYS`, default 7 days).

## CMS API (dashboard)

No trailing slashes, matching the previous Go routes.

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/auth/status` | Public probe → `{ "cmsAuthEnabled": true }` |
| POST | `/auth/login` | `{ email, password }` → `{ token, user }` |
| GET | `/auth/me` | Current CMS user |
| POST | `/uploads` | Multipart `file` (image/PDF, ≤20MB) → `{ key, url, contentType }` |
| GET/POST | `/categories` | List / create |
| GET/PUT/PATCH/DELETE | `/categories/<id>` | Detail |
| GET/POST | `/projects` | Filter by `?categoryId=` |
| GET/PUT/PATCH/DELETE | `/projects/<id>` | Detail |
| GET/POST | `/requests` | Filter by `?projectId=` |
| GET/PUT/PATCH/DELETE | `/requests/<id>` | Detail |
| GET/POST | `/employees` | List / create |
| GET/PUT/PATCH/DELETE | `/employees/<id>` | Detail |
| GET/POST | `/customers` | List / create |
| GET/PUT/PATCH/DELETE | `/customers/<id>` | Detail |
| GET/POST | `/offered-services` | List / create |
| GET/PUT/PATCH/DELETE | `/offered-services/<id>` | Detail |
| GET/POST | `/digital-contracts` | List / create |
| GET/PUT/PATCH/DELETE | `/digital-contracts/<id>` | Detail |
| GET | `/digital-contracts/<id>/pdf` | Download contract PDF |
| GET/POST | `/salaries` | Filter by `?employeeId=` |
| GET/PUT/PATCH/DELETE | `/salaries/<id>` | Detail |
| GET/POST | `/quotations` | List / create (auto `quoteNumber`, computed totals) |
| GET/PUT/PATCH/DELETE | `/quotations/<id>` | Detail |
| GET | `/quotations/<id>/pdf` | Download quotation PDF |

Public (no auth):

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/public/categories` | Marketing site categories |
| GET | `/public/projects` | Filter by `?categoryId=` |
| POST | `/public/requests` | Contact form; falls back to a "General Inquiries" project |
| GET | `/public/contracts/<token>` | Contract for signing |
| POST | `/public/contracts/<token>/sign` | `{ signature }` (data URL or base64) |
| GET | `/public/files/<key>` | Serve uploaded files |

## Portal API (client portal)

Mounted under `/api`, also without trailing slashes.

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/api/auth/login` | `{ email, password }` → `{ token, user }` |
| GET | `/api/auth/me`, `/api/me` | Current user |
| GET | `/api/me/client-data` | Client + systems + websites + services + support |
| GET/POST | `/api/clients` | Clients (scoped for `CLIENT` users) |
| GET/PATCH/DELETE | `/api/clients/<id>` | Detail |
| GET/POST | `/api/systems` | Admin: filter with `?clientId=` |
| PATCH/DELETE | `/api/systems/<id>` | Update / delete |
| GET/POST | `/api/websites` | Same scoping rules |
| PATCH/DELETE | `/api/websites/<id>` | Update / delete |
| GET/POST | `/api/services` | Same scoping rules |
| PATCH/DELETE | `/api/services/<id>` | Update / delete |
| GET/POST | `/api/support` | Support threads |
| DELETE | `/api/support/<id>` | Delete |
| GET/POST | `/api/users` | Admin-only user management |
| GET/PATCH/DELETE | `/api/users/<id>` | Detail |

`CLIENT` accounts only ever see and edit their own client's records. Only
admins/staff can create/delete clients and manage users.

## Demo accounts (after `seed_demo`)

| Role | Email | Password |
| --- | --- | --- |
| CMS admin | `admin@somsuite.local` | `Admin@12345` |
| Client portal | `client@acme.example` | `Client@12345` |

## Tests

```bash
cd backend
USE_SQLITE=1 .venv/bin/python manage.py test tests -v 2
```

The suite covers auth, CRUD, camelCase round-trips, public form/signing flows,
PDF generation, uploads, and portal scoping.

## Frontend integration

Point the frontend at this service (see the root `.env.example`):

```dotenv
NEXT_PUBLIC_CMS_API_URL=http://localhost:8000
```

The dashboard and public forms (`src/lib/cms-api.ts`) always use this API. The client
portal (`src/lib/api.ts`) still uses its browser-only sample data.

## Layout

```
backend/
  config/            settings, urls, wsgi/asgi
  apps/common/       shared models, camelCase serializers, permissions, errors
  apps/accounts/     custom user, auth views, bootstrap command, admin
  apps/cms/          dashboard models/API, PDFs, seed command
  apps/portal/       client portal models/API
  tests/             API tests
  Dockerfile
  docker-compose.yml
```

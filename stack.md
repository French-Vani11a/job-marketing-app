# Claims Control System — Tech Stack & Design Reference

This document captures everything needed to build a new project for the same company using the same standards.

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 18.2 | UI framework |
| TypeScript | 5.3 | Type safety |
| Vite | 5.1 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| React Router | 6.22 | Client-side routing |
| Recharts | 2.12 | Charts and data visualisation |
| Lucide React | 0.323 | Icon library |
| Axios | 1.6 | HTTP client |
| date-fns | 3.3 | Date formatting and manipulation |
| jsPDF | 2.5 | Client-side PDF download (Claim Control Record) |
| jspdf-autotable | 3.8 | PDF table generation |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Python | 3.11 | Runtime |
| FastAPI | 0.109 | REST API framework |
| Uvicorn | 0.27 | ASGI server |
| SQLAlchemy | 2.0 | ORM |
| PostgreSQL | 15 | Primary database |
| psycopg2-binary | 2.9 | PostgreSQL driver |
| Pydantic | 2.6 | Data validation and schemas |
| pydantic-settings | 2.2 | Settings from .env |
| python-jose | 3.3 | JWT authentication |
| bcrypt | 4.2 | Password hashing (used directly, no passlib) |
| email-validator | 2.1 | Email field validation (required by Pydantic `EmailStr`) |
| fpdf2 | 2.7 | Server-side PDF generation for email attachments |
| pandas / openpyxl | 2.2 / 3.1 | CSV & Excel export |
| APScheduler | 3.10 | Background scheduled jobs (overdue reminders, OTP cleanup) |
| aiofiles | 23.2 | Async file uploads |
| aiosmtplib | — | Async SMTP email sending |

### Infrastructure
| Technology | Purpose |
|---|---|
| Docker | Containerisation |
| Docker Compose | Multi-container orchestration |
| PostgreSQL 15 Alpine | Database container |
| Nginx | Frontend static file serving + API reverse proxy |

---

## Project Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.tsx              # App shell with TopNav + <Outlet>
│   │   │   ├── TopNav.tsx              # Top nav with logo.png, global search, profile
│   │   │   ├── ClaimForm.tsx           # Create / edit claim modal form
│   │   │   ├── ClaimSettingsModal.tsx  # Admin: 4-tab settings modal
│   │   │   ├── SendToInsurerModal.tsx  # Send claim to insurer via email
│   │   │   ├── StatusBadge.tsx         # Coloured status pill
│   │   │   ├── Modal.tsx               # Reusable modal wrapper
│   │   │   └── LoadingSpinner.tsx
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx         # JWT auth state, login/logout, OTP flow
│   │   ├── pages/
│   │   │   ├── Login.tsx               # Email + password login; redirects to OTP if required
│   │   │   ├── VerifyOtp.tsx           # 6-digit OTP entry page (email 2FA)
│   │   │   ├── Dashboard.tsx           # Executive dashboard with charts
│   │   │   ├── Claims.tsx              # Claims list with search, filters, settings icon
│   │   │   ├── ClaimDetail.tsx         # Full claim page (6 tabs)
│   │   │   ├── Reminders.tsx           # All reminders tabbed view
│   │   │   ├── Reports.tsx             # Reports with CSV/Excel export
│   │   │   ├── Users.tsx               # Admin: user management
│   │   │   └── AuditLogs.tsx           # Admin: audit trail
│   │   ├── services/
│   │   │   └── api.ts                  # All Axios API calls
│   │   ├── types/
│   │   │   └── index.ts                # TypeScript interfaces + constants
│   │   ├── utils/
│   │   │   └── pdf.ts                  # jsPDF Claim Control Record (client download)
│   │   ├── App.tsx                     # Routes + ProtectedRoute wrapper
│   │   ├── main.tsx
│   │   └── index.css                   # Tailwind + global component classes
│   ├── public/
│   │   ├── logo.png                    # Application logo (used in TopNav + Login)
│   │   └── favicon.svg
│   ├── nginx.conf
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   ├── user.py
│   │   │   ├── claim.py              # Claim + ClaimStatusHistory
│   │   │   ├── document.py           # ClaimDocument
│   │   │   ├── reminder.py           # ClaimReminder
│   │   │   ├── note.py               # ClaimNote
│   │   │   ├── timeline.py           # ClaimTimeline
│   │   │   ├── audit_log.py          # AuditLog
│   │   │   ├── insurer.py
│   │   │   ├── cover_type.py         # CoverType with required_documents list
│   │   │   ├── login_otp.py          # Email OTP records (hashed, expiry, rate limit)
│   │   │   ├── claim_communication.py # Sent email records per claim
│   │   │   └── system_settings.py    # JSONB key-value settings store
│   │   ├── routers/
│   │   │   ├── auth.py               # /auth/token, /auth/me, /auth/verify-otp, /auth/resend-otp
│   │   │   ├── claims.py             # CRUD + status change
│   │   │   ├── documents.py          # Upload / delete; triggers auto-status on upload
│   │   │   ├── notes.py
│   │   │   ├── reminders.py
│   │   │   ├── timeline.py
│   │   │   ├── users.py
│   │   │   ├── audit_logs.py
│   │   │   ├── dashboard.py
│   │   │   ├── reports.py
│   │   │   ├── insurers.py
│   │   │   ├── cover_types.py        # CRUD cover types + document requirements
│   │   │   ├── settings.py           # GET/PUT /settings/statuses, /settings/general
│   │   │   └── send_to_insurer.py    # POST /claims/{id}/send-to-insurer; GET /claims/{id}/communications
│   │   ├── services/
│   │   │   ├── scheduler.py          # APScheduler: overdue reminders + OTP cleanup
│   │   │   ├── pdf_service.py        # fpdf2: generate_claim_pdf_bytes() for email attachments
│   │   │   └── email_service.py      # send_email_with_attachments() via SMTP
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── security.py               # bcrypt hashing, JWT, role guards
│   │   └── config.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
├── nginx/
│   └── default.conf
├── docker-compose.yml
├── .gitignore
└── stack.md
```

---

## Colour Palette

| Name | Hex | Usage |
|---|---|---|
| **Brand Orange** | `#f97316` | Primary buttons, active nav pill, focus rings, accents |
| **Brand Orange Hover** | `#ea580c` | Button hover state |
| **Brand Orange Light** | `#fff7ed` | Active pill background tint, badge backgrounds, card highlights |
| **Page Background** | `#f8fafc` | App background |
| **Card Background** | `#ffffff` | Cards, modals |
| **Border** | `#e5e7eb` / `gray-100` | Card borders, dividers |
| **Text Primary** | `#111827` (gray-900) | Headings, important text |
| **Text Secondary** | `#6b7280` (gray-500) | Body text, labels |
| **Success** | `#22c55e` | Settled, Completed, Active |
| **Warning** | `#f59e0b` | Documents Pending, Due Soon |
| **Danger** | `#ef4444` | Cancelled, Overdue |
| **Info** | `#3b82f6` | Reported, informational |

### Claim Status Badge Colours
| Status | Background | Text | Dot |
|---|---|---|---|
| Draft | `bg-gray-100` | `text-gray-600` | gray |
| Reported | `bg-blue-50` | `text-blue-700` | blue |
| Documents Pending | `bg-amber-50` | `text-amber-700` | amber |
| Documents Received | `bg-sky-50` | `text-sky-700` | sky |
| Submitted To Insurer | `bg-purple-50` | `text-purple-700` | purple |
| Under Assessment | `bg-indigo-50` | `text-indigo-700` | indigo |
| Awaiting Authorisation | `bg-orange-50` | `text-orange-700` | orange |
| Authorised | `bg-teal-50` | `text-teal-700` | teal |
| Settlement Pending | `bg-cyan-50` | `text-cyan-700` | cyan |
| Settled | `bg-green-50` | `text-green-700` | green |
| Cancelled | `bg-red-50` | `text-red-700` | red |

---

## UI Design Rules

### Layout
- **No sidebar.** Navigation is entirely through the top navigation bar.
- Top nav: `sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm h-14`
- Main content area: `max-w-screen-2xl mx-auto px-4 sm:px-6 py-6`
- Page content uses `space-y-5` or `space-y-6` for vertical rhythm

### Top Navigation
- Logo: `<img src="/logo.png" />` — served from `frontend/public/logo.png`. Swap this file to rebrand.
- Nav links rendered as **rounded pill buttons**
- Active pill: `bg-[#f97316] text-white shadow-sm rounded-full`
- Inactive pill: `text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full`
- Right side: global search input, user avatar + dropdown (name, role, logout)
- Mobile: hamburger collapses nav into vertical list
- Settings gear icon (admin only) appears in Claims page header → opens `ClaimSettingsModal`

### Cards
```css
.card — bg-white rounded-2xl border border-gray-100 shadow-card
```
- All content sections sit inside cards
- Modals use the same card style
- Modal overlay: `fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto`
- Modal content: `card w-full max-w-{size} my-8`
- Click outside or Escape to close

### Buttons
```css
.btn-primary   — bg-[#f97316] text-white hover:bg-[#ea580c] rounded-lg
.btn-secondary — bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-lg
.btn-danger    — bg-red-600 text-white hover:bg-red-700 rounded-lg
.btn-sm        — px-3 py-1.5 text-xs (smaller variant)
```

### Forms / Inputs
```css
.input  — rounded-lg border border-gray-200 px-3 py-2 text-sm, focus:ring-2 focus:ring-[#f97316]
.label  — block text-sm font-medium text-gray-700 mb-1
```
- Form grids: `.form-grid` = `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`
- Forms open in modals, not inline

### Tables
```css
.table-container — overflow-x-auto rounded-xl border border-gray-100
.table           — min-w-full divide-y divide-gray-100
thead            — bg-gray-50
.th              — px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider
.td              — px-4 py-3.5 text-sm text-gray-700 whitespace-nowrap
.tr-hover        — hover:bg-orange-50/40 cursor-pointer border-b border-gray-50
```
- Clicking a row navigates to its detail page (not a modal)

### Badges
```css
.badge — inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
```
- `StatusBadge` component renders a coloured dot + label

### Icons
- Library: **Lucide React**
- Standard: `h-4 w-4`
- Small (in buttons/badges): `h-3.5 w-3.5`
- Large (page headers): `h-5 w-5` or `h-6 w-6`

---

## Authentication & Roles

JWT-based. Token stored in `localStorage`. Expires after 480 minutes (8 hours).

### Two-Factor Authentication (Email OTP)
- On login, backend returns `{ requires_otp: true, user_id }` instead of a JWT
- Frontend navigates to `/verify-otp` page
- User enters the 6-digit code emailed to them
- Backend verifies hashed OTP (bcrypt) → issues JWT on success
- OTP expires in 10 minutes; max 5 attempts per code; max 3 codes per user per hour
- Rate limit counters tracked in `login_otps` table
- Backdoor account bypasses OTP entirely

### Roles
| Role | Access |
|---|---|
| `admin` | Full access including Users, Audit Logs, and Settings |
| `general` | Create and manage claims, documents, notes, reminders |
| `viewer` | Read-only — no create / edit / delete |

### Route Protection (App.tsx)
```tsx
<ProtectedRoute>           // Must be logged in
<ProtectedRoute adminOnly> // Admin only (Users, Audit Logs)
```

### Backend Guards (security.py)
```python
get_current_user    # Any authenticated user
require_admin       # Admin role only
require_not_viewer  # Admin or General (blocks Viewer from writes)
```

### Special Accounts
- **Administrator** — seeded on startup, `is_system=True`, hidden from Users list, password-only editable
- **Backdoor** — login with `username=__backdoor__`, password from `BACKDOOR_PASSWORD` env var, bypasses OTP, never appears in any list

### Axios 401 Interceptor
The global 401 interceptor that clears localStorage and redirects to `/login` is skipped for `/auth/*` endpoints (verify-otp, resend-otp), so wrong-OTP errors are handled by the OTP page rather than booting the user out.

---

## Environment Variables

```env
# backend/.env
DATABASE_URL=postgresql://user:pass@host:5432/dbname
SECRET_KEY=your-very-long-random-secret-key-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=480
SEED_DEFAULT_ADMIN=true
DEFAULT_ADMIN_USERNAME=admin@claims.com
DEFAULT_ADMIN_PASSWORD=Admin@1234
BACKDOOR_PASSWORD=your-backdoor-password
UPLOADS_DIR=/app/uploads

# SMTP (optional — if not set, email actions log to console in dev mode)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=sender@example.com
SMTP_PASSWORD=yourpassword
SMTP_FROM_EMAIL=noreply@example.com
```

---

## API Conventions

- Base URL: `/api`
- Auth: `Bearer <token>` in `Authorization` header
- List endpoints return `{ total: number, items: [] }`
- Pagination: `?skip=0&limit=50`
- Dates: ISO string `YYYY-MM-DD`
- Errors: `{ detail: "message" }` from FastAPI
- File uploads: `multipart/form-data` to `/api/claims/{id}/documents`
- Files served at `/uploads/{claim_id}/{filename}`
- Default currency: **USD** (`$`). Also supports ZiG, GBP, ZAR, EUR.

### Key Routes
```
POST   /api/auth/token                   # Login; returns JWT or {requires_otp, user_id}
POST   /api/auth/verify-otp              # Submit OTP → returns JWT
POST   /api/auth/resend-otp              # Resend OTP (rate limited)
GET    /api/auth/me

GET    /api/claims              ?search=&status=&insurer=&officer_id=&date_from=&date_to=&skip=&limit=
POST   /api/claims
GET    /api/claims/{id}
PUT    /api/claims/{id}
DELETE /api/claims/{id}
PATCH  /api/claims/{id}/status           { status, notes }
GET    /api/claims/{id}/status-history
GET    /api/claims/{id}/timeline
GET    /api/claims/{id}/document-status  # Required docs status + warning flags
GET    /api/claims/{id}/documents
POST   /api/claims/{id}/documents        (multipart; triggers auto-status if all docs present)
DELETE /api/claims/{id}/documents/{doc_id}
GET    /api/claims/{id}/notes
POST   /api/claims/{id}/notes
DELETE /api/claims/{id}/notes/{note_id}
GET    /api/claims/{id}/reminders
POST   /api/claims/{id}/send-to-insurer  # Email claim to insurer, advances status
GET    /api/claims/{id}/communications   # List of sent emails for a claim

GET    /api/reminders           ?status=&type=
POST   /api/reminders
PUT    /api/reminders/{id}
PATCH  /api/reminders/{id}/complete
DELETE /api/reminders/{id}

GET    /api/dashboard/summary
GET    /api/dashboard/charts
GET    /api/dashboard/recent-claims
GET    /api/dashboard/upcoming-reminders
GET    /api/dashboard/recent-activity

GET    /api/reports/claims      ?report_type=open|settled|cancelled|pending_docs&format=json|csv|excel
GET    /api/reports/by-insurer
GET    /api/reports/overdue-reminders

GET    /api/users
POST   /api/users
PUT    /api/users/{id}
DELETE /api/users/{id}
GET    /api/users/officers

GET    /api/audit-logs
GET    /api/insurers

GET    /api/cover-types
POST   /api/cover-types
PUT    /api/cover-types/{id}
DELETE /api/cover-types/{id}

GET    /api/settings/statuses
PUT    /api/settings/statuses
GET    /api/settings/general             # { insurer_sla_days: 7 }
PUT    /api/settings/general

GET    /api/health
```

---

## Claim Number Format

Auto-generated on creation: **`CCR-YYYY-NNNN`**

Example: `CCR-2026-0001`, `CCR-2026-0042`

Logic: find highest sequence for current year, increment by 1, zero-pad to 4 digits.

---

## Claim Status Workflow

```
Draft → Reported → Documents Pending ──(auto)──> Documents Received → Submitted To Insurer
  → Under Assessment → Awaiting Authorisation → Authorised
  → Settlement Pending → Settled
                       → Cancelled (any point)
```

### System Statuses (locked — cannot be renamed or deleted)
- Draft
- Documents Pending
- Documents Received
- Settled
- Cancelled

### Auto-Status Trigger
When a document is uploaded, the backend checks whether all required documents for the claim's cover type are now present. If so, and the current status is `Documents Pending`, the status automatically advances to `Documents Received`. This is recorded in timeline and status history.

### Document Warning Banner
If a claim is at or past `Documents Received` but required documents are missing (e.g., a required doc was deleted), a warning banner appears at the top of the claim detail page. Status does **not** revert.

Every transition is recorded in `claim_status_history` and `claim_timeline`.

---

## Cover Types & Document Requirements

- Admins manage cover types in the Settings modal (Claims page header → ⚙)
- Each cover type has a list of required document names
- Cover type is mandatory on every claim
- A cover type with active claims cannot be deleted
- System uses the cover type's required document list to drive the auto-status trigger and document warning banner

---

## Send to Insurer

Available when: `claim.status === 'Documents Received'` AND claim has at least one document AND user is not a Viewer.

### Flow
1. Officer clicks **Send to Insurer** button on claim detail page
2. `SendToInsurerModal` opens — pre-filled with insurer's `contact_email`, default subject and message, all documents pre-selected
3. Officer can adjust To, CC, Subject, Message, and selected attachments
4. Backend (`POST /api/claims/{id}/send-to-insurer`):
   - Validates status and documents
   - Generates a Claim Control Record PDF via fpdf2 (server-side)
   - Attaches selected uploaded documents
   - Sends email via SMTP (or logs to console in dev mode if SMTP not configured)
   - Updates claim: status → `Submitted To Insurer`, sets `submitted_to_insurer_at`, `insurer_email`, `insurer_response_due_at`
   - Records `ClaimCommunication`, `ClaimTimeline`, `AuditLog`, `ClaimStatusHistory`
5. SLA due date = submission date + `insurer_sla_days` (configurable in Settings → General tab)

---

## PDF Generation

### Client-side (download)
- Uses `jsPDF` + `jspdf-autotable` in `frontend/src/utils/pdf.ts`
- `generateClaimPDF(claim, documents, notes, reminders)` → downloads `CCR-YYYY-NNNN_Claim_Control_Record.pdf`
- Table head colour: `[249, 115, 22]` (brand orange)

### Server-side (email attachment)
- Uses `fpdf2` in `backend/app/services/pdf_service.py`
- `generate_claim_pdf_bytes(claim, documents)` → returns raw bytes for MIME attachment
- Must use Latin-1-safe characters only (no em-dash, no bullet — use `-` and `*` instead)

---

## Settings (Admin Only)

Accessible via the ⚙ icon in the Claims page header. Four tabs:

| Tab | Content |
|---|---|
| Status Workflow | Reorder custom statuses; system statuses are locked |
| Cover Types | Add / edit / delete cover types |
| Document Requirements | Manage required documents per cover type |
| General | `insurer_sla_days` (1–365) — SLA for insurer response |

Settings are stored in the `system_settings` table as JSONB keyed by `"statuses"` and `"general"`.

---

## Background Jobs (APScheduler)

File: `backend/app/services/scheduler.py`

| Job | Schedule | Action |
|---|---|---|
| `check_overdue_reminders` | Every 1 hour | Finds all `Pending` reminders where `reminder_date < today`, sets status to `Overdue` |
| `cleanup_expired_otps` | Every 1 hour | Deletes expired OTP records from `login_otps` table |

Scheduler starts in the FastAPI `lifespan` context and runs once immediately on startup.

---

## Database Tables

| Table | Purpose |
|---|---|
| `users` | Accounts with role, hashed password, is_system flag |
| `claims` | Core claim records (includes `cover_type_id`, `submitted_to_insurer_at`, `insurer_email`, `insurer_response_due_at`) |
| `claim_status_history` | Every status transition with who/when/why |
| `claim_documents` | Uploaded file metadata |
| `claim_notes` | Free-text notes, public or private |
| `claim_reminders` | Time-based tasks linked to claims |
| `claim_timeline` | Auto-written event log for every action |
| `audit_logs` | Full system audit trail with old/new values (JSONB) |
| `insurers` | Seeded insurer list for dropdowns |
| `cover_types` | Cover type definitions with `required_documents` (JSON array) |
| `login_otps` | Email OTP records: hashed code, expiry, attempt count, rate limit counter |
| `claim_communications` | Record of every email sent per claim (to, cc, subject, attachments) |
| `system_settings` | JSONB key-value store: `"statuses"`, `"general"` |

---

## Docker

```yaml
services:
  postgres:   # PostgreSQL 15 Alpine — port 5432
  backend:    # FastAPI — port 8000
  frontend:   # Nginx serving built React — port 3000
```

Frontend `Dockerfile` uses `npm install` (not `npm ci`) because there is no `package-lock.json`.

**Safe update (data preserved):**
```bash
docker compose down
docker compose up -d --build
```

**Full reset (destroys data):**
```bash
docker compose down -v
docker compose up -d --build
```

**Add new DB columns without losing data (SQLAlchemy `create_all` won't add columns to existing tables):**
```bash
docker exec -it claims_db psql -U claimsuser -d claimsdb -c "
  ALTER TABLE claims ADD COLUMN IF NOT EXISTS submitted_to_insurer_at TIMESTAMPTZ;
  ALTER TABLE claims ADD COLUMN IF NOT EXISTS insurer_email VARCHAR;
  ALTER TABLE claims ADD COLUMN IF NOT EXISTS insurer_response_due_at TIMESTAMPTZ;
"
```

**Reset a password directly in the DB:**
```bash
docker exec -it claims_backend python -c "
from app.database import SessionLocal
from app.models.user import User
from app.security import get_password_hash
db = SessionLocal()
u = db.query(User).filter(User.email == 'admin@claims.com').first()
u.hashed_password = get_password_hash('NewPassword@123')
db.commit()
db.close()
print('Password updated')
"
```

**Clear OTP rate limit for a user (if locked out during testing):**
```bash
docker exec -it claims_db psql -U claimsuser -d claimsdb -c "
  DELETE FROM login_otps WHERE user_id = (SELECT id FROM users WHERE email = 'user@example.com');
"
```

**View live backend logs:**
```bash
docker logs -f claims_backend
```

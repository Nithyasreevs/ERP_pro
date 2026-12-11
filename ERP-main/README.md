# ARROW Institute ERP

Production-grade multi-branch Institute ERP foundation (Owner-side foundation).

## Tech Stack

- **Frontend**: React 19 (Vite), React Router, TanStack Query, Axios, Tailwind CSS
- **Backend**: Node.js, Express (ES Modules), Zod, Helmet, CORS, Rate Limiting
- **Database**: MySQL 8, Prisma ORM

## Project Structure

```text
arrow-erp/
  docker-compose.yml        # MySQL 8 with named volume and healthcheck
  .gitignore
  README.md
  server/
    prisma/
      schema.prisma         # Database schema (6 core models)
      seed.js               # Idempotent seed (4 branches, owner, default settings)
    src/
      config/               # Env configuration & Prisma client
      middleware/           # authenticate, requireRole, branchScope, audit, errorHandler
      routes/               # auth, branches, settings, auditLogs, users
      services/             # emailService interface (console implementation)
      utils/                # crypto, jwt, totp, password, validators
      app.js                # Express app setup
      index.js              # Server entry point
    tests/                  # Vitest + Supertest integration tests
  client/
    src/
      api/                  # Axios client with refresh & branch interceptors
      components/           # ProtectedRoute, OwnerShell, ComingSoon, UI helpers
      context/              # AuthContext (in-memory token), BranchContext
      pages/                # Login, Forgot/Reset Password, People, AuditLog, Settings, Security
```

## Quick Start

1. **Start MySQL 8**
   ```bash
   docker compose up -d
   ```

2. **Setup Server**
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run db:migrate
   npm run db:seed
   npm run dev
   ```

3. **Setup Client** (in a new terminal)
   ```bash
   cd client
   cp .env.example .env
   npm install
   npm run dev
   ```

4. **Default Owner Login**
   - URL: `http://localhost:5173`
   - Email: `owner@arrow.local`
   - Password: `ChangeMe@123` (or `SEED_OWNER_PASSWORD` from `server/.env`)

## Environment Variables (`server/.env`)

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | MySQL 8 connection string | `mysql://root:arrow_root_password@localhost:3306/arrow_erp` |
| `JWT_ACCESS_SECRET` | Secret for signing short-lived access JWTs | — |
| `JWT_REFRESH_SECRET` | Secret context for refresh token handling | — |
| `ACCESS_TTL` | Access token lifetime | `15m` |
| `REFRESH_TTL_DAYS` | Refresh token lifetime in days | `7` |
| `CLIENT_URL` | Allowed CORS origin & reset link base URL | `http://localhost:5173` |
| `PORT` | Express HTTP port | `4000` |
| `NODE_ENV` | `development`, `test`, or `production` | `development` |
| `SEED_OWNER_PASSWORD` | Initial password for seeded owner account | `ChangeMe@123` |
| `TOTP_ENCRYPTION_KEY` | Key used for AES-256-GCM encryption of 2FA secrets | Derived fallback if omitted |

## Architecture Notes

### Authentication & Token Rotation
- **Access Tokens** (`{ sub, role, branchId }`) are short-lived (`15m`) and kept **in memory only** on the frontend (`AuthContext`). Every authenticated request verifies the user still exists and `isActive === true`.
- **Refresh Tokens** are cryptographically random opaque tokens sent in `httpOnly`, `sameSite=strict` (`secure` in production) cookies. Only their **SHA-256 hash** is stored in `RefreshToken`.
- **Rotation & Reuse Detection**: `POST /api/auth/refresh` revokes the presented token and issues a new one. If an already-revoked refresh token is presented again, **all** refresh tokens for that user are immediately revoked.
- **Account Lockout & Rate Limiting**: `POST /api/auth/login` is rate-limited to 10 attempts / 15 min per IP, and accounts lock for 15 minutes after 5 consecutive failed password attempts.
- **2FA (TOTP)**: Uses `otplib` and `qrcode`. Secrets are encrypted with AES-256-GCM before storage in `User.twoFactorSecret`.

### Branch Scoping
- `branchScope` middleware sets `req.scope.branchIds` on every scoped request.
- **OWNER**: reads `?branch=all|<branchId>` (default `all`, validated against `Branch`), returning all active branch IDs or the selected branch ID.
- **All other roles (`HEAD`, `ADMIN`, `ACCOUNTANT`, `TEACHER`)**: query parameter `?branch` is ignored and `req.scope.branchIds` is forced to `[req.user.branchId]`.
- `scopedWhere(req)` returns `{ branchId: { in: req.scope.branchIds } }` for Prisma `where` clauses.

### Money & Audit Log Rules
- All monetary values are stored as integer **paise** (`BigInt` in Prisma/MySQL), never floating-point numbers.
- `AuditLog` is strictly insert-only across the entire codebase.

## Next Modules to Build

- **Control**: Overview KPIs, Approvals workflow (respecting `headApprovalLimitPaise`)
- **Academics**: Academic calendar, Syllabus progress, Practicals & exams, Students, Student ID cards
- **Growth**: Admissions pipeline, Field team GPS tracking
- **Money**: Fees collection, Expenses, Budget, Payroll (using `pfPercent`, `pfCeilingPaise`, `workingDaysPerMonth`)
- **People & Rules**: KPI / increments (`incrementTiers`) / incentives, SOP & fines (`fineCapPercent`), To-do calendar, Leave (`paidLeavesPerYear`)
- **System**: Needs & complaints, Issues, Messages

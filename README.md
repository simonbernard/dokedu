# Dokedu

Fork of [dokedu/dokedu](https://github.com/dokedu/dokedu) — software for documenting and evaluating learning progress.

Upstream product: [dokedu.org](https://dokedu.org)

The UI is German (informal *du*). Each screen has a help panel. Tags still exist in the database but are hidden.

© 2019-present, Dokedu UG (haftungsbeschränkt)

## Features

**Einträge** — learning observations. Each entry has a text, an observation date, the students involved, subjects (**Fächer**) with a grade, and optional events. Grades are 1–6 (1 best). Lists support search, student/teacher filters, sort, and a PDF export of the current result set.

**Schüler** — student directory and profiles (class, birthday, place of birth). From a profile, **Fächer** shows that child’s standing per subject, with a history of each grade change (from an entry or set manually). Latest grade per subject is what reports use.

**Veranstaltungen** — projects, trips, or themes you can attach observations to (name, description, date range).

**Fächer** — a flat subject catalogue (no nested competences). Admins create subjects with name, colour, and year-range hint. The catalogue starts empty. You attach subjects on an entry; you set or review grades on the student or on the entry.

**Anwesenheit** — daily attendance. The day defaults to today. Everyone is present unless marked absent, late (optional minutes), or sick. Comments are available on non-present statuses.

**Berichte** — one learning report per student, edited as a Typst PDF with live preview. Cover page uses organisation name, subtitle, and logo. Optional introduction, subject selection, German grades 1–6 (can be hidden), date range, and “graded subjects only”. Status (draft / in progress / review / done) is a note for staff, not part of the PDF.

**Einstellungen**

- **Organisation** — name, subtitle, and logo (cover page).
- **Benutzer** — owner, admin, and teacher accounts. Admins/owners create users; the person gets an invite mail to set a password. Email and role cannot change afterwards. Students do not get logins.
- **Schüler** — create, edit, archive. Class is 1–13.
- **Fächer** — maintain the subject catalogue.
- **Datenexport** — ZIP of CSV tables (no passwords). Admins/owners only.

**Accounts** — first owner is created at `/register` when registration is enabled. Everyone else is invited. Password reset is a one-time mail link (24 hours). Minimum password length is 8.

## Stack

Nuxt 4 (SPA), Bun, Postgres, Drizzle, S3-compatible object storage, Typst for PDF reports.

## Development

Needs [Bun](https://bun.sh) and Postgres.

```bash
docker compose up -d          # local Postgres on :5432
bun install
bun run db:migrate
bun run dev
```

`docker-compose.yaml` is **local Postgres only**. It is not the production stack.

## Environment

| Variable | Purpose |
| --- | --- |
| `NUXT_DSN` | Postgres connection string |
| `NUXT_SESSION_PASSWORD` | Session secret |
| `NUXT_APP_URL` | Public origin (invite and reset links) |
| `NUXT_ALLOW_REGISTER` | Set to `true` only to create the first user at `/register` |
| `NUXT_S3_ENDPOINT` | S3-compatible API URL |
| `NUXT_S3_BUCKET` | Bucket name |
| `NUXT_S3_REGION` | Region |
| `NUXT_S3_ACCESS_KEY_ID` | Access key |
| `NUXT_S3_SECRET_ACCESS_KEY` | Secret key |
| `NUXT_SMTP_HOST` | SMTP host |
| `NUXT_SMTP_PORT` | SMTP port |
| `NUXT_SMTP_SECURE` | `true` for implicit TLS (e.g. 465) |
| `NUXT_SMTP_TLS_SERVERNAME` | Certificate name if it differs from the host |
| `NUXT_SMTP_USER` | SMTP username |
| `NUXT_SMTP_PASSWORD` | SMTP password |
| `NUXT_SMTP_FROM` | From header |

## Docker

Push to `main` builds and publishes `ghcr.io/simonbernard/dokedu` (linux/amd64). The image runs migrations, then the Nuxt server on port 3000.

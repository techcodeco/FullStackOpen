# Full Stack Open – Part 4: Blog List Backend

This project covers exercises 4.1–4.23 of the University of Helsinki Full Stack Open course. It is a backend-only project; the React frontend is developed in Part 5.

## Requirements

- Node.js 22.3.0 or newer
- MongoDB (local or MongoDB Atlas)

## Setup (Windows PowerShell)

```powershell
Copy-Item .env.example .env
npm install
```

Edit `.env` and set:

- `MONGODB_URI` to a development database, e.g. the `bloglist` database
- `TEST_MONGODB_URI` to a separate test database, e.g. `bloglist_test`
- `SECRET` to a long random secret used to sign JWTs
- `PORT` (defaults to 3003)

**Important:** never commit `.env`. The test database is intentionally separate because the API tests delete and recreate records.

## Run the application

```powershell
npm run dev
```

API endpoints:

- `GET /api/blogs`
- `POST /api/blogs` (Bearer token required)
- `PUT /api/blogs/:id`
- `DELETE /api/blogs/:id` (only the creator can delete)
- `GET /api/users`
- `POST /api/users`
- `POST /api/login`
- `GET /health`

## Run tests

```powershell
npm test
```

Run only the helper-function unit tests:

```powershell
npm run test:helpers
```

Run API integration tests:

```powershell
npm run test:api
```

Tests use `TEST_MONGODB_URI`; do not point it at a database containing data you need to keep.

## Lint

```powershell
npm run lint
```

## Exercise coverage

| Exercises | Implementation |
|---|---|
| 4.1–4.2 | Blog model, Express API, npm project, modular routers/controllers |
| 4.3–4.7 | `dummy`, `totalLikes`, `favoriteBlog`, `mostBlogs`, `mostLikes` and unit tests |
| 4.8–4.12 | SuperTest API tests, JSON response, `id` serialization, create blog, default likes, required title/url |
| 4.13–4.14 | Delete and update blog endpoints |
| 4.15–4.17 | User creation with bcrypt hash, validation, uniqueness, populate relationships |
| 4.18–4.23 | JWT login, protected blog creation, token/user extractor middleware, owner-only deletion, authorization tests |

## Test tooling

Tests use the built-in Node.js test runner (`node:test`) and SuperTest. The `cross-env` scripts are compatible with Windows PowerShell.

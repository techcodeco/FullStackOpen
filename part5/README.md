# Full Stack Open – Part 5

This folder contains the Blog List frontend and a separate Playwright end-to-end test project for exercises 5.1–5.31.

## Projects

- `bloglist-frontend/`: React 19 + Vite + React Router + Material UI + Axios + Vitest/React Testing Library. Includes login and account registration via the Part 4 `POST /api/users` endpoint.
- `bloglist-e2e/`: Playwright end-to-end tests.
- `backend-patch/`: small additive changes required by the Part 5 E2E setup and by the existing Part 4 backend.

## Important compatibility notes

1. The current Part 4 backend in this repository uses port `3003` by default. The Vite proxy in `bloglist-frontend/vite.config.js` targets `http://127.0.0.1:3003`.
2. The official Part 5b material uses React 19 for `ref` as a prop and `useImperativeHandle`. The frontend therefore pins React 19-compatible dependency ranges.
3. The Blog List frontend expects the Part 4 API endpoints `/api/login`, `/api/blogs`, and `/api/users`. The `/register` page creates an account through `POST /api/users`; after successful registration, it redirects to `/login` with the username prefilled. Registration does not automatically log the user in because the Part 4 users endpoint does not issue a JWT.
4. Part 5's Like request sends the existing blog owner reference. The supplied `backend-patch/blogs-put-route.js` keeps the existing owner intact and rejects ownership changes.
5. The E2E tests reset the database. They must use a separate MongoDB database via `TEST_MONGODB_URI`, never the development database.

## 1. Apply the small Part 4 backend patch

In `part4/phonebook-backend/app.js`:

- Add the two imports shown in `backend-patch/app.js` near the other model imports.
- Add the test-only `/api/testing/reset` route shown there before `unknownEndpoint` and `errorHandler`.

In `part4/phonebook-backend/controllers/blogs.js`, replace the existing `PUT /:id` route with the version in `backend-patch/blogs-put-route.js`.

In `part4/phonebook-backend/package.json`, add this script to the existing `scripts` object:

```json
"start:test": "cross-env NODE_ENV=test node index.js"
```

In `part4/phonebook-backend/.env`, add a dedicated test database URI (use the same cluster but a different database name):

```env
TEST_MONGODB_URI=mongodb+srv://.../bloglist_test?retryWrites=true&w=majority
```

Do not commit `.env` or share its contents.

## 2. Run the backend

In terminal 1:

```powershell
cd part4/phonebook-backend
npm install
npm run dev
```

The API should be available on `http://localhost:3003`.

## 3. Run the frontend

In terminal 2:

```powershell
cd part5/bloglist-frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## 4. Run frontend unit/component tests

From `part5/bloglist-frontend`:

```powershell
npm test
npm run lint
npm run build
```

The tests cover the Blog component's collapsed/expanded state, Like handler, BlogForm submission, and role-based actions in the routed blog detail view.

## 5. Run Playwright end-to-end tests

The E2E config starts the Part 4 backend with `NODE_ENV=test` and starts Vite. It requires `TEST_MONGODB_URI` in the Part 4 `.env` file and the backend patch above.

In a terminal:

```powershell
cd part5/bloglist-e2e
npm install
npx playwright install chromium
npm test
```

The E2E suite resets `bloglist_test` before each test, creates test users, and checks login success/failure, creating blogs, liking, owner-only deletion, and sorting by likes.

## 6. Git commit plan

Recommended independent commits after each group has been tested:

```text
Complete exercises 5.1-5.4: Blog List login and notifications
Complete exercises 5.5-5.12: Togglable, refs, blog actions and frontend ESLint
Complete exercises 5.13-5.16: React component tests
Complete exercises 5.17-5.23: Blog List end-to-end tests
Complete exercises 5.24-5.28: React Router and route authorization
Complete exercises 5.29-5.31: Material UI styling
```

Only mark an exercise done in the university submission system after its requirements are implemented and tested.
## Test selector compatibility note

The MUI `TextField` components render a required-field asterisk in their associated labels. The BlogForm and RegisterForm tests therefore use anchored regular-expression label queries (for example, `/^name/i`) instead of exact string matches. This keeps the tests resilient while still selecting the intended accessible labels.

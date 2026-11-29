# Full Stack Open — Part 3: Phonebook

This project implements the University of Helsinki Full Stack Open Part 3 phonebook exercises (3.1–3.21).

## Requirements

- Node.js 22.3.0 or newer (the course material is based on Node 22.3.0)
- npm
- A MongoDB Atlas database for exercises 3.12–3.21

## Setup

1. Copy `.env.example` to `.env`.
2. Replace `MONGODB_URI` with your MongoDB Atlas connection string. Never commit `.env`.
3. Install backend dependencies:

   ```bash
   npm install
   ```

4. Start the backend:

   ```bash
   npm run dev
   ```

   The API runs at `http://localhost:3001`.

## Frontend development

Open a second terminal in this directory:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. In development, Vite calls the backend at `http://localhost:3001/api/persons`.

## Full-stack production build (exercise 3.21)

From the backend project root:

```bash
npm run build
npm start
```

Open `http://localhost:3001`. Express serves the production React build from `client/dist` and the API from `/api/persons`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/persons` | List all persons |
| GET | `/api/persons/:id` | Get one person |
| POST | `/api/persons` | Create a person |
| PUT | `/api/persons/:id` | Update a person |
| DELETE | `/api/persons/:id` | Delete a person |
| GET | `/info` | Phonebook count and request time |
| GET | `/api/health` | Health check |

## Initial sample data

To load the four sample phonebook records used in exercise 3.1 into an empty MongoDB database, run:

```bash
npm run seed
```

The seed script never overwrites a non-empty database.

## MongoDB command-line exercise (3.12)

The recommended method is to keep the full connection string in the ignored `.env` file:

```bash
node mongo.js
node mongo.js "Anna" "040-123456"
```

For compatibility with the original exercise syntax, remove or leave `MONGODB_URI` unset and configure `MONGODB_URI_TEMPLATE` in `.env`, using `{PASSWORD}` where the database user's password belongs. Then run:

```bash
node mongo.js yourpassword
node mongo.js yourpassword "Anna" "040-123456"
```

Do not put real passwords in source files or commit them to Git.

## REST Client requests

Open `requests/persons.rest` in VS Code with the REST Client extension and run the requests. Replace `REPLACE_WITH_ID` with an id returned by the API.

## Lint

From this directory:

```bash
npm run lint
```

The ESLint configuration targets the Node.js backend files; the React client is built separately with Vite.

## Deployment (exercises 3.10 and 3.21)

The backend is the only deployed service. For Render, set the service Root Directory to `part3/phonebook-backend`, Build Command to `npm install && npm run build`, and Start Command to `npm start`. Add `MONGODB_URI` as a secret environment variable in the host dashboard and set `NODE_ENV=production`. Do not deploy the Vite frontend as a separate service: the Express backend serves `client/dist`. The `client/dist` directory is intentionally not ignored by Git; after the production build, include it in the final deployment commit as required by the course deployment workflow.

The actual public deployment must be completed from your own hosting account; this repository does not contain database credentials or a fabricated deployment URL.

## Exercise coverage

- 3.1–3.8: Express server, info route, REST endpoints, validation of creation, Morgan request logging including POST body.
- 3.9: Existing Part 2 phonebook React app connected to the Express API.
- 3.10: Backend deployment configuration and deployment instructions.
- 3.11: Frontend production build served by the backend.
- 3.12: MongoDB command-line list/add utility.
- 3.13–3.18: MongoDB-backed list/create/delete/update, centralized error handling, database-backed single-person and info routes.
- 3.19–3.20: Mongoose name and phone-number validation; frontend displays server validation errors.
- 3.21: Full-stack production build served from Express.

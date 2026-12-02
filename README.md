# FinSight — Day 03 Implementation

FinSight uses React + Vite on the frontend and Node.js + Express + MySQL on the backend.

## Day 03 implementation status

| Module | Status |
|---|---|
| 1. Frontend structure, reusable components, React Router | Implemented |
| 2. Login, registration, API calls, JWT persistence, logout | Implemented |
| 3. Protected routes and role-based Admin/User routing | Implemented |
| 4. User dashboard connected to summary, monthly summary and recent transaction APIs | Implemented |
| 5. Financial record create, read, edit, delete; categories loaded from API | Implemented |
| 6. Contact Us form connected to contact API | Implemented |
| 7. Admin overview, user listing/details, activate/deactivate, messages and read/new status | Implemented |
| 8. Home, About, navigation and public pages | Implemented |

The supplied UI reference images and `bg01.png` / `bg02.png` are in `client/public/assets/`. Existing backend source files have been retained.

## Run the project

### 1. Start MySQL
Start your local MySQL server and ensure the existing `finsight_db` database and tables are present.

### 2. Configure the backend
Create `server/.env` using `server/.env.example` as a template. Enter your own MySQL credentials and a JWT secret. Do not commit `.env`.

### 3. Run the backend
```bash
cd server
npm install
npm run dev
```
The API runs at `http://localhost:5000`.

### 4. Run the frontend in a second terminal
```bash
cd client
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

The frontend API base URL is set in `client/.env` to `http://localhost:5000`.

## Notes
- Admin pages require a user account whose database `role` is `admin`.
- Registration creates a normal `user` account.
- The frontend sends the JWT as `Authorization: Bearer <token>` for protected APIs.
- No backend controller, route, database schema or existing API behavior was intentionally changed for this Day 03 frontend implementation.

## Day 03 final additions

- Added `client/src/components/SummaryCard.jsx` as a reusable dashboard summary card and updated the Dashboard to use it.
- The Transactions page retrieves the authenticated user's records from `GET /api/records`; the backend query filters by the authenticated JWT user's ID and joins category details. This displays live MySQL records when the server and database are running.

## Day 03 database verification

After configuring `server/.env` and starting MySQL + the backend:
1. Register or log in with a user account.
2. Create a financial record from **Add Transaction**.
3. Open **Transactions** and confirm the new record appears.
4. Refresh the page and confirm it is still present (database persistence).
5. Edit and delete the record, then confirm the list reflects each change.
6. Open **Dashboard** and confirm its summary and recent transactions reflect the database.

The source code is connected to the database APIs; successful live verification depends on the local MySQL database and credentials supplied by the developer.

# FinSight

### Business Financial Intelligence Dashboard

A full-stack financial management dashboard for small businesses and
independent entrepreneurs.

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/API-Express-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
:::

------------------------------------------------------------------------

## Overview

**FinSight** is a Business Financial Intelligence Dashboard designed to
help small businesses and independent entrepreneurs manage their
financial records in one centralized application.

Users can record and organize income and expenses, monitor financial
performance through dashboard summaries, review monthly trends, and
generate print-friendly financial reports. The application also includes
authentication and role-based access for Admin and User accounts.

Instead of maintaining separate spreadsheets or notebooks, FinSight
brings everyday financial record management and business-level financial
insights into one place.

<img width="1895" height="865" alt="image" src="https://github.com/user-attachments/assets/4b30c2d7-d11b-4eed-a31b-1bcc3749644c" />

<img width="1887" height="862" alt="image" src="https://github.com/user-attachments/assets/b3b692b4-4579-44ce-9dbf-81a53b746cf3" />

<img width="1897" height="862" alt="image" src="https://github.com/user-attachments/assets/674f22d3-7e9a-4bdc-bbed-0f91dbb6c861" />


## Key Features

-   **Authentication and authorization:** User registration and login
    with JWT-based authentication and role-based access.
-   **Role management:** Separate User and Admin capabilities.
-   **Financial dashboard:** Summary of total income, total expenses,
    net profit, balance, and profit margin.
-   **Transaction management:** Create, view, edit, and delete income
    and expense records.
-   **Categories:** Organize transactions using income and expense
    categories.
-   **Search and filtering:** Find transactions using available
    transaction filters.
-   **Reports and analytics:** Review monthly financial trends and
    generate print-friendly reports.
-   **Admin dashboard:** View and manage user accounts and review
    contact messages.
-   **Contact Us:** Allow visitors to submit messages through the
    application.

## User Roles

  -----------------------------------------------------------------------
  Role                                Capabilities
  ----------------------------------- -----------------------------------
  **User**                            Register and log in, view a
                                      personal dashboard, manage their
                                      own financial records, and view
                                      reports.

  **Admin**                           Access administrative
                                      functionality, view and manage user
                                      accounts, review contact messages,
                                      and use the financial features.
  -----------------------------------------------------------------------

New public registrations receive the **User** role by default. Admin
access must be assigned through a controlled setup process; users should
not be able to grant themselves Admin privileges.

## Technology Stack

  Layer             Technologies
  ----------------- ----------------------------------------
  Frontend          React, Vite, JavaScript, Vanilla CSS
  UI and charts     React Icons, Chart.js, react-chartjs-2
  HTTP requests     Axios
  Backend           Node.js, Express.js
  Database          MySQL
  Database driver   mysql2
  Authentication    JSON Web Tokens (JWT), bcryptjs
  Configuration     dotenv
  API testing       Postman

## Project Structure

``` text
FinSight/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── .env                 # Create locally; do not commit
│   ├── package.json
│   └── server.js
│
├── Documentation/
├── postman/
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to download and run FinSight on your local
machine.

### 1. Prerequisites

Install the following before starting:

-   **Git** --- to clone the repository.
-   **Node.js and npm** --- use a Node.js version supported by the Vite
    version in `client/package.json`.
-   **MySQL Server** --- for the application database.
-   **MySQL Workbench** (recommended) --- to create and manage the
    database.
-   A code editor such as **Visual Studio Code**.

Verify that Node.js and npm are installed:

``` bash
node --version
npm --version
```

Verify Git:

``` bash
git --version
```

### 2. Download the Project

Clone the repository:

``` bash
git clone https://github.com/Pooja-Patkar-Cosmo/FinSight.git
```

Move into the project directory:

``` bash
cd FinSight
```

You can also download the ZIP file from the GitHub repository using
**Code → Download ZIP**, then extract it.

### 3. Configure the MySQL Database

1.  Start your MySQL server.
2.  Open MySQL Workbench or a MySQL command-line client.
3.  Create the database:

``` sql
CREATE DATABASE finsight_db;
```

4.  Select the database:

``` sql
USE finsight_db;
```

5.  Initialize the required tables and any seed data before starting the
    backend.

**Database schema note:** The backend code uses the tables `users`,
`categories`, `financial_records`, and `contact_messages`. A database
schema/SQL dump is not currently documented in this repository's setup
materials. The project maintainer should provide or add the matching
schema and seed SQL file so a new developer can initialize the database
reliably. Do not assume that creating the database alone creates the
required tables.

### 4. Configure Backend Environment Variables

Open a terminal at the project root and move into the server directory:

``` bash
cd server
```

Install backend dependencies:

``` bash
npm install
```

Create a file named **`.env`** inside the `server` directory:

``` env
# Server configuration
PORT=5000

# MySQL database configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=finsight_db

# JWT configuration
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

Replace `your_mysql_password` with your local MySQL password. Replace
the JWT secret with a long, random, private value.

> **Important:** Keep `.env` private. Never commit database passwords,
> JWT secrets, or other credentials to GitHub. The `.env` file should
> remain ignored by Git.

### 5. Configure Frontend Environment Variables

Open a **second terminal** at the project root:

``` bash
cd client
```

Install frontend dependencies:

``` bash
npm install
```

Create a file named **`.env`** inside the `client` directory:

``` env
VITE_API_URL=http://localhost:5000/api
```

The frontend uses this variable as the base URL for Axios API requests.
If the backend runs on a different host or port, update this value
accordingly.

### 6. Run the Backend

In the terminal opened inside the `server` directory, run:

``` bash
npm run dev
```

The backend uses Nodemon for development. The default port is `5000`.

When the database connection succeeds, the terminal should display
messages similar to:

``` text
MySQL Database Connected Successfully!
Server running on port 5000
```

You can check the API health route by opening:

``` text
http://localhost:5000/
```

Expected response:

``` text
FinSight API is running!
```

For a normal start without Nodemon, use:

``` bash
npm start
```

### 7. Run the Frontend

In the second terminal, opened inside the `client` directory, run:

``` bash
npm run dev
```

Vite will display the local development URL in the terminal, usually:

``` text
http://localhost:5173/
```

Open the displayed URL in your browser.

### 8. Run Both Applications Together

Keep both terminals running:

  Terminal   Directory           Command
  ---------- ------------------- ---------------
  Backend    `FinSight/server`   `npm run dev`
  Frontend   `FinSight/client`   `npm run dev`

The frontend communicates with the backend through the API URL
configured in `client/.env`.

## Available Scripts

### Frontend (`client/`)

  Command             Description
  ------------------- ---------------------------------------------
  `npm run dev`       Start the Vite development server.
  `npm run build`     Create a production build in `client/dist`.
  `npm run preview`   Preview the production build locally.
  `npm run lint`      Run ESLint checks.

### Backend (`server/`)

  Command         Description
  --------------- ---------------------------------
  `npm run dev`   Start the backend with Nodemon.
  `npm start`     Start the backend with Node.js.

## Application Workflow

1.  Open the FinSight home page.
2.  Register a new account or log in with existing credentials.
3.  Access the dashboard to review financial summaries.
4.  Add income or expense records with the relevant category, amount,
    date, and description.
5.  View, edit, delete, and filter transactions.
6.  Review monthly financial charts and reports.
7.  Print a report for the required period.
8.  Admin users can access administrative features for user accounts and
    contact messages.

## Security Notes

-   Passwords are hashed before storage; plain-text passwords should
    never be stored.
-   Protected API routes use JWT authentication.
-   Administrative operations require role-based authorization.
-   Financial records are associated with the authenticated user.
-   Database credentials and JWT secrets are configured through
    environment variables.
-   Do not publish `.env` files, passwords, tokens, or production
    credentials.

## Troubleshooting

  -----------------------------------------------------------------------
  Issue                               What to check
  ----------------------------------- -----------------------------------
  `npm` is not recognized             Install Node.js and reopen the
                                      terminal.

  Backend cannot connect to MySQL     Confirm MySQL is running and verify
                                      `DB_HOST`, `DB_PORT`, `DB_USER`,
                                      `DB_PASSWORD`, and `DB_NAME` in
                                      `server/.env`.

  Database/table errors               Confirm the database and all
                                      required tables have been
                                      initialized using the project's
                                      matching SQL schema.

  Frontend cannot reach the API       Confirm the backend is running and
                                      `VITE_API_URL` in `client/.env` is
                                      `http://localhost:5000/api` for the
                                      default local setup.

  Port is already in use              Stop the other process using the
                                      port or configure an available port
                                      and update the frontend API URL if
                                      necessary.

  Dependencies are missing            Run `npm install` inside the
                                      relevant `client` or `server`
                                      directory.
  -----------------------------------------------------------------------

## Project Information

-   **Project:** FinSight -- Business Financial Intelligence Dashboard
-   **Project category:** Web Programming Technologies (WPT)
-   **Team:** Team 6
-   **Repository:**
    [Pooja-Patkar-Cosmo/FinSight](https://github.com/Pooja-Patkar-Cosmo/FinSight)

------------------------------------------------------------------------

::: {align="center"}
**FinSight --- Bringing business finances into focus.**
:::

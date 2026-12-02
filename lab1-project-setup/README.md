# Lab 1 — Project setup

Development of server applications on the Node.js platform.

## What this lab covers

- Initialize the Express REST API project.
- Install dependencies with `npm install`.
- Create the initial Git commit and connect the local repository to GitHub.
- Start the application in development mode with `npm run dev`.

## Source files

| File | Purpose |
|---|---|
| `package.json` | Project metadata, dependencies and npm scripts (`dev`, `prod`) |
| `.gitignore` | Ignored files (`node_modules`, logs, environment files) |
| `src/server.js` | Entry point: starts the Express server and listens on the configured port |
| `src/app.js` | Express application: middleware setup, route mounting, 404 and error handlers |
| `src/db/connection.js` | Database connection: MongoDB via `monk`, with an in-memory stub database fallback |
| `src/db/schema.js` | Joi validation schema for employee records |
| `src/middlewares/index.js` | `notFound` and `errorHandler` middlewares |
| `src/routes/employees.js` | Employees controller mounted at `/api/employees` |

## Environment

Copy `.env.example` to `.env.dev` (development) or `.env.prod` (production) locally.
Environment files contain local secrets and are not committed to Git.

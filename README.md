# REST Service — Node.js Laboratory Works

Course: Advanced Technologies of Software Development (Node.js)

This repository contains the source code for Laboratory Works 1–3 of the REST service.
Laboratory Work 4 (ESLint configuration and formatting settings) is intentionally **not** included.

## Contents

| Lab | Folder | Topic |
|-----|--------|-------|
| Lab 1 | `lab1-project-setup/` | Project initialization, Git and GitHub setup, dependencies, starting the server |
| Lab 2 | `lab2-employees-rest-api/` | REST endpoints for the employees collection (GET all, GET by ID, POST, DELETE) |
| Lab 3 | `lab3-users-api-and-middleware/` | Request-time middleware, users controller, wiring in the Express app |

## Figure-to-code mapping

Each figure in the lab report corresponds to the source code listed below.

### Lab 1 — Project setup

| Figure in report | Code it comes from |
|---|---|
| Fig. 1 — Project tree and `package.json` | `lab1-project-setup/package.json`; project layout under `src/` |
| Fig. 2 — Initial commit (11 files, 4447 insertions) | All files listed under `lab1-project-setup/` |
| Fig. 3 — `git log`, `git status`, `git remote -v` | Git repository metadata (no source file) |
| Fig. 4 — Packages installed (`npm ls --depth=0`) | Dependencies and devDependencies in `package.json` |
| Fig. 5 — `npm run dev`: stub DB enabled, port 8080 | `src/server.js`, `src/app.js`, `src/db/connection.js` |
| Fig. 6 — Remote repository connection | Git remote configuration (no source file) |
| Fig. 7 — `git ls-remote origin` | Remote repository metadata (no source file) |

### Lab 2 — Employees REST API

| Figure in report | Code it comes from |
|---|---|
| Fig. 1 — GET `/api/employees` | `router.get('/')` in `lab2-employees-rest-api/src/routes/employees.js` |
| Fig. 2 — GET `/api/employees/1` | `router.get('/:id')` in the same file |
| Fig. 3 — POST `/api/employees` | `router.post('/')` in the same file |
| Fig. 4 — DELETE `/api/employees/5` | `router.delete('/:id')` in the same file |

### Lab 3 — Users API and middleware

| Figure in report | Code it comes from |
|---|---|
| Fig. 1 — All users and `?from=..&to=..` range | `router.get('/')` in `lab3-users-api-and-middleware/src/routes/users.js` |
| Fig. 2 — Jobs, user by username, user by `_id` | `router.get('/jobs')`, `router.get('/username/:username')`, `router.get('/:id')` in the same file |
| Fig. 3 — `requestTime` middleware | `requestTime` in `lab3-users-api-and-middleware/src/middlewares/index.js` |
| Fig. 4 — Middleware and users controller connected | `lab3-users-api-and-middleware/src/app.js` |
| Fig. 5 — Updated service launched (`npm run dev`) | `src/server.js`, `src/db/connection.js` (stub database) |
| Fig. 6 — GET `/api/users` with `X-Request-Time` header | `router.get('/')` in `users.js`; header set in the `requestTime` middleware |
| Fig. 7 — GET by username and by `_id` | `router.get('/username/:username')`, `router.get('/:id')` in `users.js` |
| Fig. 8 — GET `/jobs` and range query | `router.get('/jobs')`, `router.get('/')` in `users.js` |
| Fig. 9 — Commit `164fe2b` | Git metadata for Lab 3 |

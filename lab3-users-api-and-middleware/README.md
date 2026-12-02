# Lab 3 — Users API and middleware

Updating the REST service. Commit with the completed task: `164fe2b`.

## What this lab adds

- A new `requestTime` middleware that records the arrival time of each request and sets the `X-Request-Time` response header.
- A new controller for the `user` collection under `/api/users`.
- Wiring the middleware and the users controller into the Express application.

## Source files

| File | Purpose |
|---|---|
| `src/routes/users.js` | Users controller: all users, ID range `?from=..&to=..`, jobs list, user by username, user by `_id` |
| `src/middlewares/index.js` | `requestTime` middleware plus the existing `notFound` and `errorHandler` handlers |
| `src/app.js` | Mounts `requestTime`, the employees router and the users router |
| `src/db/connection.js` | In-memory stub data extended with the three seed users |

## Users endpoints

| Endpoint | Route in `src/routes/users.js` |
|---|---|
| All users, or users in ID range | `router.get('/')` |
| Distinct job titles | `router.get('/jobs')` |
| User by username | `router.get('/username/:username')` |
| User by `_id` | `router.get('/:id')` |

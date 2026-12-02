# Lab 2 — Employees REST API

Study of the functioning of the REST service.

This controller exposes the CRUD endpoints for the `employees` collection under `/api/employees`.

| Endpoint | Method | Route in `src/routes/employees.js` |
|---|---|---|
| Get all employees | GET | `router.get('/')` |
| Get one employee by ID | GET | `router.get('/:id')` |
| Create an employee | POST | `router.post('/')` |
| Update an employee | PUT | `router.put('/:id')` |
| Delete an employee | DELETE | `router.delete('/:id')` |

Validation uses the Joi schema from the Lab 1 project; database access goes through the shared `db/connection.js` module.

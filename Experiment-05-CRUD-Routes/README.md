# Experiment 05: Implementing GET, POST, PUT, and DELETE Routes in Node.js

## Aim
Implement in-memory CRUD routes (`/students` and `/students/{id}`) using only the built-in Node.js `http` module, with JSON parsing, validation (`400`), and missing route/student handling (`404`).

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Test all endpoints in Postman (for `POST` and `PUT`, select **Body → raw → JSON**).

## Postman Test Table
| Method | URL | Request Body | Status | Response |
| :--- | :--- | :--- | :--- | :--- |
| GET | `http://localhost:3000/students` | — | | |
| POST | `http://localhost:3000/students` | `{"name":"Diya","age":21}` | | |
| PUT | `http://localhost:3000/students/{id}` | `{"name":"Diya Sharma","age":22}` | | |
| DELETE | `http://localhost:3000/students/{id}` | — | | |

*(Replace `{id}` with the numeric `id` returned by `POST`. Fill in Status and Response from your actual Postman run.)*

## Screenshots
Save as:
- `../output/Experiment-05-GET.png`
- `../output/Experiment-05-POST.png`
- `../output/Experiment-05-PUT.png`
- `../output/Experiment-05-DELETE.png`

## Result
*(Record your observation after testing all four methods in Postman.)*

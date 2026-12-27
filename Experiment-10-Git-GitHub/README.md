# Student REST API (Express + MongoDB)

## Overview
A cleanly structured RESTful Student API separated into `models/`, `routes/`, and `server.js` for version control and GitHub submission under `FSD-Workshop-I-Experiments`.

## Features
- Create, list, update, and delete student records in MongoDB
- Schema validation and automatic `createdAt` / `updatedAt` timestamps via Mongoose
- Environment-based configuration with `dotenv` (no secrets committed)
- Consistent HTTP status codes (`200`, `201`, `400`, `404`, `500`)

## Tech Stack
- Node.js (LTS, ES modules)
- Express.js
- MongoDB & Mongoose
- `dotenv`
- Git & GitHub

## Prerequisites
- Node.js LTS and npm
- MongoDB running locally or a MongoDB Atlas cluster
- Git installed and a GitHub account

## Installation
```bash
cd Experiment-10-Git-GitHub
npm install
```

## Environment Setup
Copy `.env.example` to `.env` (never commit `.env`):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

## Run Command
```bash
npm start
```

## API Endpoints
| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health/status message | `200 OK` |
| `POST` | `/students` | Create a student | `201 Created` |
| `GET` | `/students` | Fetch all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

## Testing Steps (Postman)
1. `POST http://localhost:3000/students` with JSON `{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}`
2. `GET http://localhost:3000/students`
3. `PUT http://localhost:3000/students/{id}` with JSON `{"age":21}`
4. `DELETE http://localhost:3000/students/{id}`

## Git Concepts
- **Repository:** Project directory tracked by Git (`.git/` at the root of `FSD-Workshop-I-Experiments` — no nested `git init`).
- **Commit:** A snapshot of staged changes saved with a message and timestamp.
- **Branch:** An independent line of development (default: `main`).
- **Remote:** A hosted copy of the repository (e.g., `origin` on GitHub).

## Security Note
Never commit `.env`, `node_modules/`, database passwords, or API keys. If a secret is ever accidentally committed, **rotate/revoke the credential immediately**—deleting the file in a later commit does not remove it from Git history.

## Screenshot
Save GitHub repository / terminal push output as `../output/Experiment-10.png`.

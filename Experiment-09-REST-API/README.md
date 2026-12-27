# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
Build a REST API using Express, Mongoose, and `dotenv` with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`, starting the HTTP server only after MongoDB connects.

## Steps to Run
1. Copy `.env.example` to `.env` and confirm `MONGODB_URI` points to your local MongoDB or Atlas cluster.
2. Run:
   ```bash
   cd Experiment-09-REST-API
   npm install
   node server.js
   ```
3. Test in Postman:
   - `POST http://localhost:3000/students` with `{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}` → `201`
   - `GET http://localhost:3000/students` → `200`
   - `PUT http://localhost:3000/students/{id}` with `{"age":21}` → `200`
   - `DELETE http://localhost:3000/students/{id}` → `200`

## Screenshots
Save as `../output/Experiment-09-POST.png`, `Experiment-09-GET.png`, `Experiment-09-PUT.png`, `Experiment-09-DELETE.png` (or combined `../output/Experiment-09.png`).

## Result
*(Record your observation after testing all endpoints in Postman.)*

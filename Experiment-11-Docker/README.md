# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Aim
Containerize the Student REST API using a `Dockerfile` and `.dockerignore`, build the `fsd-student-api` image, run it as `student-api` with runtime environment variables, and verify `GET /` and `/students`.

## Steps to Run
Ensure Docker Desktop and local MongoDB are running (and `package-lock.json` exists via `npm install`).

```bash
cd Experiment-11-Docker
docker build -t fsd-student-api .
docker run -d --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI=mongodb://host.docker.internal:27017/studentDB fsd-student-api
docker ps
docker logs student-api
```
Open `http://localhost:3000/` (should display `Student API is running`).

Cleanup after verification:
```bash
docker stop student-api
docker rm student-api
```

## Screenshot
Save terminal output (`docker build`, `docker ps`, `docker logs student-api`) and browser output (`http://localhost:3000/`) as `../output/Experiment-11.png`.

## Result
*(Record your observation after building and running the container.)*

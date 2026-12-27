# Experiment 12: Student Management System Using MERN, Docker, and Render

## Aim
Build a full-stack Student Management System with React (Vite), Express, and MongoDB, containerize it with Docker, and deploy it on Render.

## Structure
- `backend/` — Express + Mongoose + CORS + `dotenv` API (`PORT=5000`, `GET /health`, `/api/students`)
- `frontend/` — Vite + React UI calling `VITE_API_BASE_URL` via `fetch`

## Local Run
**Backend:**
```bash
cd Experiment-12-MERN-Student-System/backend
npm install
npm start
```
**Frontend (separate terminal):**
```bash
cd Experiment-12-MERN-Student-System/frontend
npm install
npm run dev
```
Open `http://localhost:5173`, add a student (expect `"Student added"`), refresh the page to confirm persistence, and test delete.

## Docker Build
```bash
cd Experiment-12-MERN-Student-System/backend
docker build -t sms-backend .

cd ../frontend
docker build --build-arg VITE_API_BASE_URL=http://localhost:5000 -t sms-frontend .
```

## Render Deployment
1. Push `FSD-Workshop-I-Experiments` to GitHub.
2. Create a **MongoDB Atlas** cluster (strong password, restrict IP access list).
3. Deploy `backend/` as a **Web Service** on Render (Docker or Node). Set env vars:
   - `MONGODB_URI` = your Atlas connection string
   - `CLIENT_ORIGIN` = your deployed frontend URL
   - `PORT` = provided by Render (or `5000`)
4. Verify `GET https://<backend-url>/health` returns `{"status":"ok"}`.
5. Deploy `frontend/` as a **Static Site** on Render (build command `npm run build`, publish dir `dist`). Set env var:
   - `VITE_API_BASE_URL` = your deployed backend URL *(never put secrets in `VITE_` variables)*
6. Rebuild/redeploy the frontend if `VITE_API_BASE_URL` changed, and verify records persist after page refresh.

## Screenshot
Save local/deployed UI and `/health` verification screenshots as `../output/Experiment-12.png` (or `Experiment-12-Local.png`, `Experiment-12-Deployed.png`).

## Result
*(Record your observation after testing locally and on Render.)*

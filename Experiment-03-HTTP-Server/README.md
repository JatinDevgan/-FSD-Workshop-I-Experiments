# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
Create a basic HTTP server using Node.js `http.createServer()` on port `3000` that responds with `Hello World`, status code `200`, `Content-Type: text/plain; charset=utf-8`, and custom header `X-Workshop: FSD-Workshop-I`.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Open `http://localhost:3000` in a browser or Postman and inspect the status code and headers (`Content-Type` and `X-Workshop`). Stop with `Ctrl+C`.

## Screenshot
Save browser/Postman and terminal output as `../output/Experiment-03.png`.

## Result
The HTTP server responded with `200 OK`, body `Hello World`, and both required headers.

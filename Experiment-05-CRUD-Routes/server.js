const http = require("http");

const PORT = 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 }
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function validateStudentInput(data, isUpdate = false) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Body must be a JSON object";
  }
  if (!isUpdate || data.name !== undefined) {
    if (typeof data.name !== "string" || !data.name.trim()) {
      return "name must be a non-empty string";
    }
  }
  if (!isUpdate || data.age !== undefined) {
    if (typeof data.age !== "number" || !Number.isFinite(data.age) || data.age <= 0) {
      return "age must be a positive number";
    }
  }
  if (isUpdate && data.name === undefined && data.age === undefined) {
    return "Provide at least name or age to update";
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || `localhost:${PORT}`}`);
  const pathname = url.pathname;
  const method = req.method;

  try {
    // GET /students
    if (method === "GET" && pathname === "/students") {
      return sendJson(res, 200, students);
    }

    // POST /students
    if (method === "POST" && pathname === "/students") {
      let data;
      try {
        data = await readJsonBody(req);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
      const validationError = validateStudentInput(data, false);
      if (validationError) {
        return sendJson(res, 400, { error: validationError });
      }
      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    }

    // Match /students/{id}
    const idMatch = pathname.match(/^\/students\/([^/]+)$/);
    if (idMatch) {
      const id = Number(idMatch[1]);
      if (!Number.isInteger(id)) {
        return sendJson(res, 400, { error: "Invalid student ID" });
      }

      const index = students.findIndex((s) => s.id === id);

      if (method === "PUT") {
        let data;
        try {
          data = await readJsonBody(req);
        } catch (err) {
          return sendJson(res, 400, { error: err.message });
        }
        const validationError = validateStudentInput(data, true);
        if (validationError) {
          return sendJson(res, 400, { error: validationError });
        }
        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }
        if (data.name !== undefined) students[index].name = data.name.trim();
        if (data.age !== undefined) students[index].age = data.age;
        return sendJson(res, 200, students[index]);
      }

      if (method === "DELETE") {
        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }
        students.splice(index, 1);
        return sendJson(res, 200, { message: "Student deleted" });
      }
    }

    return sendJson(res, 404, { error: "Route not found" });
  } catch (err) {
    console.error("Server error:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

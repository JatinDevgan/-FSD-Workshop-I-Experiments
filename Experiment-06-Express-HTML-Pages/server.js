import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

const app = express();
const PORT = 3000;

async function serveHtml(fileName, res) {
  try {
    const filePath = path.join(publicDir, fileName);
    const html = await readFile(filePath, "utf-8");
    res.status(200).type("text/html; charset=utf-8").send(html);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).type("text/plain; charset=utf-8").send("Internal server error");
  }
}

app.get("/", (req, res) => serveHtml("index.html", res));
app.get("/about", (req, res) => serveHtml("about.html", res));
app.get("/contact", (req, res) => serveHtml("contact.html", res));

app.use((req, res) => {
  res.status(404).type("text/plain; charset=utf-8").send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

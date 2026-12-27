const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");
const dirPath = path.join(__dirname, "demo-dir");
const renamedDirPath = path.join(__dirname, "demo-dir-renamed");
const nestedFilePath = path.join(dirPath, "sample.txt");

async function runFileAndDirCRUD() {
  try {
    // --- File CRUD ---
    console.log("=== File CRUD ===");
    await fs.writeFile(filePath, "FSD Workshop-I\n", "utf-8");
    console.log("File created.");

    const originalContent = await fs.readFile(filePath, "utf-8");
    console.log("Original content:");
    console.log(originalContent.trimEnd());

    await fs.appendFile(filePath, "Learning Node.js file system module.\n", "utf-8");
    const updatedContent = await fs.readFile(filePath, "utf-8");
    console.log("Updated content:");
    console.log(updatedContent.trimEnd());

    await fs.unlink(filePath);
    console.log("File deleted.");

    // --- Directory CRUD ---
    console.log("\n=== Directory CRUD ===");
    await fs.mkdir(dirPath, { recursive: true });
    console.log("Directory created: demo-dir");

    await fs.writeFile(nestedFilePath, "Inside demo-dir", "utf-8");
    const entries = await fs.readdir(dirPath);
    console.log("Directory contents:", entries);

    await fs.rename(dirPath, renamedDirPath);
    console.log("Directory renamed: demo-dir -> demo-dir-renamed");

    const renamedEntries = await fs.readdir(renamedDirPath);
    console.log("Renamed directory contents:", renamedEntries);

    await fs.rm(renamedDirPath, { recursive: true, force: true });
    console.log("Directory removed: demo-dir-renamed");
  } catch (err) {
    console.error("File system error:", err.message);
  }
}

runFileAndDirCRUD();

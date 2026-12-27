import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI environment variable.");
  process.exit(1);
}

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, "rollNo is required"],
      trim: true,
      unique: true
    },
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true
    },
    age: {
      type: Number,
      required: [true, "age is required"],
      min: [1, "age must be at least 1"],
      max: [120, "age must be at most 120"]
    },
    branch: {
      type: String,
      required: [true, "branch is required"],
      trim: true
    }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

const app = express();
app.use(express.json());

function handleError(res, err) {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.code === 11000) {
    return res.status(400).json({ error: "Duplicate rollNo: student already exists" });
  }
  console.error("Unexpected error:", err);
  return res.status(500).json({ error: "Internal server error" });
}

// POST /students
app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (err) {
    return handleError(res, err);
  }
});

// GET /students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (err) {
    return handleError(res, err);
  }
});

// PUT /students/:id
app.put("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const updated = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json(updated);
  } catch (err) {
    return handleError(res, err);
  }
});

// DELETE /students/:id
app.delete("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return handleError(res, err);
  }
});

// Invalid JSON middleware
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  return next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }
}

startServer();

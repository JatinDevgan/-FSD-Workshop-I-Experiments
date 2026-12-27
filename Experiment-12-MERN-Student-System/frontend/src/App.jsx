import { useEffect, useState } from "react";
import { createStudent, deleteStudent, getStudents } from "./services/studentService.js";

const initialForm = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    try {
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("");
    setError("");
    try {
      await createStudent({
        rollNo: form.rollNo.trim(),
        name: form.name.trim(),
        age: Number(form.age),
        branch: form.branch.trim()
      });
      setForm(initialForm);
      setStatus("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setStatus("");
    setError("");
    try {
      await deleteStudent(id);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <h1>Student Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <input
          name="rollNo"
          placeholder="Roll No (e.g. CSE301)"
          value={form.rollNo}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          min="1"
          max="120"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="branch"
          placeholder="Branch (e.g. CSE)"
          value={form.branch}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {status && <p className="msg success">{status}</p>}
      {error && <p className="msg error">{error}</p>}

      <section>
        <h2>Students</h2>
        {loading ? (
          <p>Loading students...</p>
        ) : students.length === 0 ? (
          <p>No students found. Add one above.</p>
        ) : (
          <ul className="student-list">
            {students.map((student) => (
              <li key={student._id} className="student-item">
                <span>
                  {student.rollNo} — {student.name} — {student.age} — {student.branch}
                </span>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(student._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

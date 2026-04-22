const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [
  { id: 1, name: "Albhend", yearLevel: 1 },
  { id: 2, name: "Angelo", yearLevel: 1 },
  { id: 3, name: "Salman", yearLevel: 1 },
  { id: 4, name: "Ebasan", yearLevel: 1 },
  { id: 5, name: "Gaton", yearLevel: 1 },
  { id: 6, name: "Iligan", yearLevel: 1 }
];

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

app.post("/api/students", (req, res) => {
  const { name, yearLevel } = req.body;

  if (!name || !yearLevel) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    yearLevel: parseInt(yearLevel),
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, yearLevel } = req.body;

  if (name) student.name = name;
  if (yearLevel) student.yearLevel = parseInt(yearLevel);

  res.json(student);
});

app.delete("/api/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1);
  res.json({ message: "Deleted successfully", student: deleted });
});

app.get("/api/students/year/:year", (req, res) => {
  const filtered = students.filter(s => s.yearLevel === parseInt(req.params.year));
  res.json(filtered);
});

app.get("/api/students/search", (req, res) => {
  const { name } = req.query;
});
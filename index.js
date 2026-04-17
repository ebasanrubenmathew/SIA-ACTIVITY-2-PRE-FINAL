const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [
  { id: 1, name: "John Doe", yearLevel: 1 },
  { id: 2, name: "Jane Smith", yearLevel: 2 },
  { id: 3, name: "Mark Lee", yearLevel: 3 },
  { id: 4, name: "Anna Cruz", yearLevel: 1 },
  { id: 5, name: "Paul Reyes", yearLevel: 4 },
  { id: 6, name: "Lisa Wong", yearLevel: 2 },
  { id: 7, name: "Kyle Tan", yearLevel: 3 },
  { id: 8, name: "Mia Santos", yearLevel: 1 },
  { id: 9, name: "Ethan Lim", yearLevel: 4 },
  { id: 10, name: "Sophia Yu", yearLevel: 2 },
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
  const result = students.filter(s =>
    s.name.toLowerCase().includes(name.toLowerCase())
  );
  res.json(result);
});


app.get("/api/students/stats", (req, res) => {
  const total = students.length;

  const perYear = {};
  students.forEach(s => {
    perYear[s.yearLevel] = (perYear[s.yearLevel] || 0) + 1;
  });

  res.json({ total, perYear });
});


app.get("/api/students/random", (req, res) => {
  const random = students[Math.floor(Math.random() * students.length)];
  res.json(random);
});


app.get("/api/students/count", (req, res) => {
  res.json({ count: students.length });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
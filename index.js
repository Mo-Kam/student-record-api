const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory students data
let students = [
    { id: 1, name: "Ama Boateng", email: "ama@example.com", age: 20, course: "Computer Science", enrollmentDate: "2026-01-15" },
    { id: 2, name: "Kofi Mensah", email: "kofi@example.com", age: 22, course: "Business", enrollmentDate: "2026-02-01" }
];

// Log requests (bonus)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// GET homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// GET all students
app.get('/api/students', (req, res) => {
    res.json(students);
});

// GET one student
app.get('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
});

// POST new student
app.post('/api/students', (req, res) => {
    const { name, email, age, course, enrollmentDate } = req.body;
    if (!name || !email || !age || !course) {
        return res.status(400).json({ error: "Name, email, age and course are required" });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        email,
        age: Number(age),
        course,
        enrollmentDate: enrollmentDate || new Date().toISOString().split('T')[0]
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// PUT update student
app.put('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ error: "Student not found" });

    students[index] = { ...students[index], ...req.body };
    res.json(students[index]);
});

// DELETE student
app.delete('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ error: "Student not found" });

    students.splice(index, 1);
    res.json({ message: "Student deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Student Record API is running on http://localhost:${PORT}`);
});
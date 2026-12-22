const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});

// Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        required: true
    }
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// CREATE - POST
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ - GET
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE - PUT
app.put('/students/:id', async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await Student.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE - DELETE
app.delete('/students/:id', async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});
const Student = require("../models/Student");

// Add student
exports.addStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  Get all students
exports.getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

// ✔ Passed students
exports.getPassed = async (req, res) => {
  const students = await Student.find({ score: { $gte: 50 } });

  res.json({
    total: students.length,
    students,
  });
};

//  Failed students
exports.getFailed = async (req, res) => {
  const students = await Student.find({ score: { $lt: 50 } });

  res.json({
    total: students.length,
    students,
  });
};

//  Weak topics
exports.getWeakTopics = async (req, res) => {
  const failed = await Student.find({ score: { $lt: 50 } });

  const result = {};

  failed.forEach((s) => {
    result[s.topic] = (result[s.topic] || 0) + 1;
  });

  res.json(result);
};

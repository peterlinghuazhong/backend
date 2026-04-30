const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  getPassed,
  getFailed,
  getWeakTopics,
} = require("../controllers/studentController");

router.post("/add", addStudent);
router.get("/", getStudents);
router.get("/passed", getPassed);
router.get("/failed", getFailed);
router.get("/weak-topics", getWeakTopics);

module.exports = router;

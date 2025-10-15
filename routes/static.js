const express = require("express");
const router = express.Router();

// Fields of Study
const fieldsOfStudy = [
  "Computer Science",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Business Administration",
  "Economics",
  "Psychology",
  "Biotechnology",
  "Mathematics",
  "Data Science",
  "Architecture",
  "Medicine",
  "Law",
  "Physics",
  "Chemistry",
  "Environmental Science",
  "Artificial Intelligence",
  "Cyber Security",
  "Marketing",
  "Design",
];

// Nationalities
const nationalities = [
  "Indian",
  "American",
  "British",
  "Canadian",
  "Australian",
  "German",
  "French",
  "Chinese",
  "Japanese",
  "Korean",
  "Italian",
  "Spanish",
  "Brazilian",
  "Russian",
  "Mexican",
  "Singaporean",
  "South African",
  "Swedish",
  "Norwegian",
  "Dutch",
];

// GET /api/static/fields-of-study
router.get("/fields-of-study", (req, res) => {
  res.json(fieldsOfStudy);
});

// GET /api/static/nationalities
router.get("/nationalities", (req, res) => {
  res.json(nationalities);
});

module.exports = router;

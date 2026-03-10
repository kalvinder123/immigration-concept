const express = require('express');
const router = express.Router();

const {
  getApplication,
  updateApplicationStatus,
  getQuestionsByStep,
  createAnswer
} = require('./applications');

router.get('/:id', getApplication);
router.patch('/:id', updateApplicationStatus);
router.get("/questions/:step", getQuestionsByStep);
router.post("/answers", createAnswer);

module.exports = router;
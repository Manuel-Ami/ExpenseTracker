const express = require('express');
const summaryController = require('../controllers/summaryController');

const router = express.Router();

// Define the route for summary
router.route('/monthlySummary').get(summaryController.getMonthlySummary)
router.route('/yearlySummary').get(summaryController.getYearlySummary)

module.exports = router;
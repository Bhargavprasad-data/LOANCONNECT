const express = require('express');
const router = express.Router();
const { applyForLoan, getUserApplications } = require('../controllers/loanController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, applyForLoan);
router.get('/my-applications', protect, getUserApplications);

module.exports = router;

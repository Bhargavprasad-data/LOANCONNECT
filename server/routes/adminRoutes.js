const express = require('express');
const router = express.Router();
const { addBank, updateBank, deleteBank, getApplications } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/banks', protect, admin, addBank);
router.put('/banks/:id', protect, admin, updateBank);
router.delete('/banks/:id', protect, admin, deleteBank);
router.get('/applications', protect, admin, getApplications);

module.exports = router;

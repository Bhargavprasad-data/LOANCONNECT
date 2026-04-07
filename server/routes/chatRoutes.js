const express = require('express');
const router = express.Router();
const { processChat } = require('../controllers/chatController');

// Allow guest usage of chat, so we don't strictly require protect middleware
// But we can optionally use it to extract user, which is handled in controller
const { protect } = require('../middleware/authMiddleware');
const optionalProtect = (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }
    next();
};

router.post('/', optionalProtect, processChat);

module.exports = router;

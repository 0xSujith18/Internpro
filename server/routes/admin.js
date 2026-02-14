const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/analytics', auth, isAdmin, adminController.getAnalytics);

module.exports = router;

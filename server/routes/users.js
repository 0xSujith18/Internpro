const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/', auth, isAdmin, userController.getAll);
router.get('/:id', auth, userController.getById);
router.put('/:id', auth, userController.update);
router.post('/:id/verify', auth, isAdmin, userController.verify);

module.exports = router;

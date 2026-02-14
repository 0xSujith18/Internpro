const express = require('express');
const router = express.Router();
const internshipController = require('../controllers/internshipController');
const { auth, isMentor } = require('../middleware/auth');

router.get('/', internshipController.getAll);
router.get('/:id', internshipController.getById);
router.post('/', auth, isMentor, internshipController.create);
router.put('/:id', auth, isMentor, internshipController.update);
router.delete('/:id', auth, isMentor, internshipController.delete);

module.exports = router;

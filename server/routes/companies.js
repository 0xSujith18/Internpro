const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const { auth, isMentor } = require('../middleware/auth');

router.get('/', companyController.getAll);
router.get('/:id', companyController.getById);
router.post('/', auth, isMentor, companyController.create);
router.put('/:id', auth, isMentor, companyController.update);
router.delete('/:id', auth, isMentor, companyController.delete);

module.exports = router;

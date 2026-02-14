const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/', auth, applicationController.getAll);
router.post('/', auth, applicationController.create);
router.put('/:id', auth, applicationController.update);
router.get('/export/csv', auth, isAdmin, applicationController.exportCSV);

module.exports = router;

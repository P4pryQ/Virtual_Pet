const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');

router.get('/', petController.getDashboard);
router.post('/create', petController.createPet);
router.post('/update', petController.updateStats);

module.exports = router;
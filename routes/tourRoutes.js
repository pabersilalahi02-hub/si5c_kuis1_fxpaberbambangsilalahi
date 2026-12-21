const express = require('express');
const router = express.Router();
const tourController = require('../controllers/tourController');

// Route untuk Category (Referencing)
router.post('/categories', tourController.createCategory);

// Route utama Tour
router.get('/', tourController.getTours);
router.post('/', tourController.createTour);

module.exports = router;

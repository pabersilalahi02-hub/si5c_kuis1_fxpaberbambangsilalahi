const express = require('express');
const router = express.Router();
const tourController = require('../controllers/tourController');

// Route untuk Category (HARUS di atas /:id)
router.get('/categories', tourController.getCategories);
router.post('/categories', tourController.createCategory);
router.put('/categories/:id', tourController.updateCategory);
router.delete('/categories/:id', tourController.deleteCategory);

// Route utama Tour
router.get('/', tourController.getTours);
router.post('/', tourController.createTour);
router.get('/:id', tourController.getTourById);
router.put('/:id', tourController.updateTour);
router.delete('/:id', tourController.deleteTour);

module.exports = router;

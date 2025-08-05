const express = require('express');
const router = express.Router();
const eventCategoryController = require('../controllers/event-category.controller.js');

// Route to create a new event category
router.post('/post', eventCategoryController.postEventCategory);
// Route to get all event categories
router.get('/gets', eventCategoryController.getEventCategories);
// // Route to get an event category by ID
router.get('/get/:id', eventCategoryController.getEventCategoryById);
// Route to update an event category by ID
router.put('/update/:id', eventCategoryController.updateEventCategory);
// Route to delete an event category by ID
router.delete('/delete/:id', eventCategoryController.deleteEventCategory);



module.exports = router;
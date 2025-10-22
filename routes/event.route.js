const express = require('express');
const router = express.Router();
const eventController = require('../controllers/event.controller.js');

// Route to create a new event
router.post('/post', eventController.postEvent);

// Route to get all events
router.get('/get', eventController.getEvents);
// Route to get a single event by ID
router.get('/get/:id', eventController.getEventById);

// Route to update an event
router.put('/update/:id', eventController.updateEvent);

// Route to delete an event
router.delete('/delete/:id', eventController.deleteEvent);

module.exports = router;
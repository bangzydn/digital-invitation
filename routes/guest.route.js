const express = require('express');
const router = express.Router();
const guestController = require('../controllers/guest.controller.js');

router.post('/post', guestController.postGuest);
router.get('/get', guestController.getGuests);
router.get('/get/:id', guestController.getGuestById);
router.put('/update/:id', guestController.updateGuest);
router.delete('/delete/:id', guestController.deleteGuest);

module.exports = router;

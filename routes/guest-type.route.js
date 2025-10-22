const express = require('express');
const router = express.Router();
const guestTypeController = require('../controllers/guest-type.controller.js');

router.post('/post', guestTypeController.postGuestType);
router.get('/get', guestTypeController.getGuestTypes);
router.get('/get/:id', guestTypeController.getGuestTypeById);
router.put('/update/:id', guestTypeController.updateGuestType);
router.delete('/delete/:id', guestTypeController.deleteGuestType);

module.exports = router;
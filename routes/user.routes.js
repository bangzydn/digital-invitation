const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller.js');

// Route to create a new user
router.post('/post', userController.postUser);
// Route to get users with pagination
router.get('/get', userController.getUser);
// Route to get a user by ID
router.get('/get/:id', userController.getUserById);
// Route to update a user by ID
router.put('/update/:id', userController.updateUser);
// Route to delete a user by ID
router.delete('/delete/:id', userController.deleteUser);


// Export the router
module.exports = router;
 

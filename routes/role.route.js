const express = require('express');
const router = express.Router();
const roleController = require('../controllers/role.controller.js');

router.post('/post', roleController.postRole);
router.get('/get', roleController.getRole);
router.get('/get/:id', roleController.getRoleById);
router.put('/update/:id', roleController.updateRole);
router.delete('/delete/:id', roleController.deleteRole);

module.exports = router;
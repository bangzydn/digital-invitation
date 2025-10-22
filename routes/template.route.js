const express = require('express');
const router = express.Router();
const templateController = require('../controllers/template.controller.js');

router.post('/post', templateController.postTemplate);
router.get('/get', templateController.getTemplates);
router.get('/get/:id', templateController.getSingleTemplate);
router.put('/update/:id', templateController.updateTemplate);
router.delete('/delete/:id', templateController.deleteTemplate);

module.exports = router;
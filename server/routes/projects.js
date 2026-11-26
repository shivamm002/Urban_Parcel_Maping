const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const asyncHandler = require('../middleware/asyncHandler');

router.get('/', asyncHandler(projectController.getProjects));
router.get('/:id', asyncHandler(projectController.getProject));
router.post('/', asyncHandler(projectController.createProject));

module.exports = router;

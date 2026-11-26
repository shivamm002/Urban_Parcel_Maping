const express = require('express');
const router = express.Router();
const parcelController = require('../controllers/parcelController');
const asyncHandler = require('../middleware/asyncHandler');

router.put('/:id', asyncHandler(parcelController.updateValidation));

module.exports = router;

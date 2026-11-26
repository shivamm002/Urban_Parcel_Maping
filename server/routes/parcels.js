const express = require('express');
const router = express.Router();
const parcelController = require('../controllers/parcelController');
const asyncHandler = require('../middleware/asyncHandler');

router.get('/', asyncHandler(parcelController.getParcels));
router.get('/buildings', asyncHandler(parcelController.getBuildings));
router.get('/roads', asyncHandler(parcelController.getRoads));
router.get('/:id', asyncHandler(parcelController.getParcel));

module.exports = router;

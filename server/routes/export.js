const express = require('express');
const router = express.Router();
const exportController = require('../controllers/exportController');
const asyncHandler = require('../middleware/asyncHandler');

router.get('/geojson', asyncHandler(exportController.exportGeoJSON));
router.get('/csv', asyncHandler(exportController.exportCSV));

module.exports = router;

const express = require('express');
const router = express.Router();

// controllers
const ctrlLocations = require('../controllers/locations');
const ctrlOthers = require('../controllers/others'); // ✅ added import

/* Locations list page */
router.get('/', ctrlLocations.homelist);

/* Location info page */
router.get('/location', ctrlLocations.locationInfo);

/* Add review page */
router.get('/location/review/new', ctrlLocations.addReview);

/* Other pages */
router.get('/about', ctrlOthers.about);

module.exports = router;

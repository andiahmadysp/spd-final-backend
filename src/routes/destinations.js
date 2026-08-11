const express = require('express');
const {
  getAllDestinations,
  getPopularDestinations,
  getLandingDestinations,
  getDestinationsByRegion,
  getDestinationById,
} = require('../controllers/destinationsController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.use(optionalAuth);

router.get('/', getAllDestinations);
router.get('/popular', getPopularDestinations);
router.get('/landing', getLandingDestinations);
router.get('/region/:region', getDestinationsByRegion);
router.get('/:id', getDestinationById);

module.exports = router;

const express = require('express');
const router = express.Router();
const { authenticate, authorizeRoles } = require('../middlewares/auth');
const ratingCtrl = require('../controllers/ratingController');

router.use(authenticate);

router.get('/mine', ratingCtrl.myRatings);
router.post('/', authorizeRoles('NORMAL'), ratingCtrl.submitRating);
router.put('/:storeId', authorizeRoles('NORMAL'), ratingCtrl.updateRating);

// Owner endpoints
router.get('/owner/store', authorizeRoles('OWNER'), ratingCtrl.ownerStoreRatings);

module.exports = router;

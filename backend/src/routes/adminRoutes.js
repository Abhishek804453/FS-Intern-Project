const express = require('express');
const router = express.Router();
const { authenticate, authorizeRoles } = require('../middlewares/auth');
const admin = require('../controllers/adminController');

router.use(authenticate, authorizeRoles('ADMIN'));

router.post('/users', admin.createUser);
router.post('/stores', admin.createStore);
router.get('/stats', admin.stats);
router.get('/users', admin.listUsers);
router.get('/stores', admin.listStores);
router.get('/users/:id', admin.getUserDetails);

module.exports = router;

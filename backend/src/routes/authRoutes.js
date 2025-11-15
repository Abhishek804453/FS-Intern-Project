const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const { authenticate } = require('../middlewares/auth');

router.post('/signup', auth.signup);
router.post('/login', auth.login);
router.post('/change-password', authenticate, auth.changePassword);

module.exports = router;

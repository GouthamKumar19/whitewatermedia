const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  registerValidator,
  loginValidator,
  refreshTokenValidator,
  updateProfileValidator,
  changePasswordValidator
} = require('../validators/auth');

router.post('/register', registerValidator, validate, authController.register);

router.post('/login', loginValidator, validate, authController.login);

router.post('/refresh', refreshTokenValidator, validate, authController.refreshAccessToken);

router.post('/logout', authController.logout);

router.get('/profile', authMiddleware, authController.getProfile);

router.put('/profile', authMiddleware, updateProfileValidator, validate, authController.updateProfile);

router.put('/change-password', authMiddleware, changePasswordValidator, validate, authController.changePassword);

router.delete('/account', authMiddleware, authController.deleteAccount);

module.exports = router;

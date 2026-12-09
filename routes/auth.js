const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { registerValidators, loginValidators, handleValidationErrors} = require('../middleware/validators');
 
router.get('/register', authController.showRegister);

router.post('/register',
  registerValidators,
  handleValidationErrors('auth/register'),
  authController.register);

router.get('/login', authController.showLogin);
router.post('/login',
  loginValidators,
  handleValidationErrors('auth/login'),
  authController.login);
router.get('/logout', authController.logout);

 
module.exports = router;
 

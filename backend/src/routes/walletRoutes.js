const express = require('express');
const { body } = require('express-validator');
const walletController = require('../controllers/walletController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Validation rules
const amountValidation = [
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be at least 0.01')
];

const betValidation = [
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be at least 0.01'),
  body('gameType')
    .optional()
    .isString()
    .withMessage('Game type must be a string')
];

const winValidation = [
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be at least 0.01'),
  body('gameType')
    .optional()
    .isString(),
  body('multiplier')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Multiplier must be a positive number')
];

// Routes
router.get('/balance', walletController.getBalance);
router.post('/deposit', amountValidation, walletController.deposit);
router.post('/withdraw', amountValidation, walletController.withdraw);
router.post('/bet', betValidation, walletController.placeBet);
router.post('/win', winValidation, walletController.recordWin);

module.exports = router;

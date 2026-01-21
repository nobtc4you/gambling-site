const { validationResult } = require('express-validator');
const walletService = require('../services/walletService');

// @desc    Get wallet balance
// @route   GET /api/wallet/balance
// @access  Private
exports.getBalance = async (req, res, next) => {
  try {
    const wallet = await walletService.getBalance(req.user._id);

    res.json({
      success: true,
      data: { wallet }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Deposit funds
// @route   POST /api/wallet/deposit
// @access  Private
exports.deposit = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { amount, description } = req.body;

    const result = await walletService.deposit(
      req.user._id,
      parseFloat(amount),
      description
    );

    res.json({
      success: true,
      message: 'Deposit successful',
      data: result
    });
  } catch (error) {
    if (error.message === 'Amount must be greater than 0') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

// @desc    Withdraw funds
// @route   POST /api/wallet/withdraw
// @access  Private
exports.withdraw = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { amount, description } = req.body;

    const result = await walletService.withdraw(
      req.user._id,
      parseFloat(amount),
      description
    );

    res.json({
      success: true,
      message: 'Withdrawal successful',
      data: result
    });
  } catch (error) {
    if (error.message === 'Insufficient balance' ||
        error.message === 'Amount must be greater than 0') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

// @desc    Place a bet
// @route   POST /api/wallet/bet
// @access  Private
exports.placeBet = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { amount, gameType, gameRoundId } = req.body;

    const result = await walletService.placeBet(
      req.user._id,
      parseFloat(amount),
      { gameType, gameRoundId }
    );

    res.json({
      success: true,
      message: 'Bet placed successfully',
      data: result
    });
  } catch (error) {
    if (error.message === 'Insufficient balance for bet' ||
        error.message === 'Bet amount must be greater than 0') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

// @desc    Record a win
// @route   POST /api/wallet/win
// @access  Private
exports.recordWin = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { amount, gameType, gameRoundId, multiplier } = req.body;

    const result = await walletService.recordWin(
      req.user._id,
      parseFloat(amount),
      { gameType, gameRoundId, multiplier }
    );

    res.json({
      success: true,
      message: 'Win recorded successfully',
      data: result
    });
  } catch (error) {
    if (error.message === 'Win amount must be greater than 0') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    next(error);
  }
};

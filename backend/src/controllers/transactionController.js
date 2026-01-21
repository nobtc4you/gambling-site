const mongoose = require('mongoose');
const transactionService = require('../services/transactionService');

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      type,
      startDate,
      endDate,
      sortBy,
      sortOrder
    } = req.query;

    const result = await transactionService.getTransactions(req.user._id, {
      page: parseInt(page),
      limit: Math.min(parseInt(limit), 100), // Max 100 per page
      type,
      startDate,
      endDate,
      sortBy,
      sortOrder
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Private
exports.getTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid transaction ID'
      });
    }

    const transaction = await transactionService.getTransactionById(
      id,
      req.user._id
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      data: { transaction }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get transaction stats
// @route   GET /api/transactions/stats
// @access  Private
exports.getStats = async (req, res, next) => {
  try {
    const stats = await transactionService.getTransactionStats(req.user._id);

    res.json({
      success: true,
      data: { stats }
    });
  } catch (error) {
    next(error);
  }
};

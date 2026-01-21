const Transaction = require('../models/Transaction');

class TransactionService {
  /**
   * Get paginated transactions for a user
   */
  async getTransactions(userId, options = {}) {
    const {
      page = 1,
      limit = 20,
      type,
      startDate,
      endDate,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = options;

    const query = { userId };

    // Apply filters
    if (type) {
      query.type = type;
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        query.createdAt.$lte = new Date(endDate);
      }
    }

    const skip = (page - 1) * limit;
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const [transactions, total] = await Promise.all([
      Transaction.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Transaction.countDocuments(query)
    ]);

    return {
      transactions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasMore: page * limit < total
      }
    };
  }

  /**
   * Get a single transaction by ID
   */
  async getTransactionById(transactionId, userId) {
    const transaction = await Transaction.findOne({
      _id: transactionId,
      userId
    }).lean();

    return transaction;
  }

  /**
   * Get transaction summary/stats for a user
   */
  async getTransactionStats(userId) {
    const stats = await Transaction.aggregate([
      { $match: { userId: userId, status: 'completed' } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' }
        }
      }
    ]);

    return stats.reduce((acc, stat) => {
      acc[stat._id] = {
        count: stat.count,
        totalAmount: stat.totalAmount
      };
      return acc;
    }, {});
  }
}

module.exports = new TransactionService();

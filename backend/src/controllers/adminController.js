const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Get platform statistics
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    // Aggregate transaction stats
    const txStats = await Transaction.aggregate([
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);

    const stats = {
      totalUsers,
      houseBalance: 0,
      totalDeposits: 0,
      totalWithdrawals: 0,
      totalBets: 0,
      totalPayouts: 0,
      houseProfit: 0
    };

    txStats.forEach(stat => {
      switch(stat._id) {
        case 'deposit':
          stats.totalDeposits = Math.abs(stat.total);
          break;
        case 'withdrawal':
          stats.totalWithdrawals = Math.abs(stat.total);
          break;
        case 'bet':
          stats.totalBets = Math.abs(stat.total);
          break;
        case 'win':
          stats.totalPayouts = Math.abs(stat.total);
          break;
      }
    });

    // House profit = bets - payouts
    stats.houseProfit = stats.totalBets - stats.totalPayouts;
    stats.houseBalance = stats.houseProfit;

    res.json(stats);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Failed to get statistics' });
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select('username email wallet role createdAt lastLoginAt')
      .sort({ createdAt: -1 });

    // Map to flatten wallet.balance
    const formattedUsers = users.map(user => ({
      _id: user._id,
      username: user.username,
      email: user.email,
      balance: user.wallet?.balance || 0,
      currency: user.wallet?.currency || 'USD',
      role: user.role,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt
    }));

    res.json({ users: formattedUsers });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Failed to get users' });
  }
};

// Get all transactions
const getTransactions = async (req, res) => {
  try {
    const { limit = 50, page = 1, type, userId } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = {};
    if (type) query.type = type;
    if (userId) query.user = userId;

    const transactions = await Transaction.find(query)
      .populate('user', 'username email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Failed to get transactions' });
  }
};

// Set user balance
const setUserBalance = async (req, res) => {
  try {
    const { id } = req.params;
    const { balance } = req.body;

    if (balance < 0) {
      return res.status(400).json({ message: 'Balance cannot be negative' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const oldBalance = user.wallet.balance;
    user.wallet.balance = balance;
    await user.save();

    // Record admin adjustment transaction
    await Transaction.create({
      user: id,
      type: 'admin_adjustment',
      amount: balance - oldBalance,
      balanceAfter: balance,
      description: `Admin adjusted balance from ${oldBalance} to ${balance}`
    });

    res.json({
      message: 'Balance updated successfully',
      newBalance: balance
    });
  } catch (error) {
    console.error('Set user balance error:', error);
    res.status(500).json({ message: 'Failed to update balance' });
  }
};

// Withdraw house funds (placeholder for actual payment integration)
const withdrawHouseFunds = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    // In a real implementation, this would:
    // 1. Verify house balance is sufficient
    // 2. Initiate withdrawal to configured wallet/bank
    // 3. Record the withdrawal

    // For now, just log it
    console.log(`House withdrawal requested: $${amount}`);

    // Record house withdrawal
    await Transaction.create({
      type: 'house_withdrawal',
      amount: -amount,
      balanceAfter: 0, // Would be actual house balance
      description: `House withdrawal: $${amount}`
    });

    res.json({
      message: `Withdrawal of $${amount} initiated successfully`,
      amount,
      status: 'pending'
    });
  } catch (error) {
    console.error('House withdrawal error:', error);
    res.status(500).json({ message: 'Failed to process withdrawal' });
  }
};

// Make user admin
const makeAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      { role: 'admin' },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'User promoted to admin',
      user: { _id: user._id, username: user.username, role: user.role }
    });
  } catch (error) {
    console.error('Make admin error:', error);
    res.status(500).json({ message: 'Failed to promote user' });
  }
};

module.exports = {
  getStats,
  getUsers,
  getTransactions,
  setUserBalance,
  withdrawHouseFunds,
  makeAdmin
};

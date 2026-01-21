const mongoose = require('mongoose');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

class WalletService {
  /**
   * Get user's current balance
   */
  async getBalance(userId) {
    const user = await User.findById(userId).select('wallet');
    if (!user) {
      throw new Error('User not found');
    }
    return user.wallet;
  }

  /**
   * Deposit funds to user's wallet
   */
  async deposit(userId, amount, description = 'Deposit') {
    if (amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const user = await User.findById(userId).session(session);
      if (!user) {
        throw new Error('User not found');
      }

      const balanceBefore = user.wallet.balance;
      const balanceAfter = balanceBefore + amount;

      // Update balance
      user.wallet.balance = balanceAfter;
      await user.save({ session });

      // Create transaction record
      const transaction = await Transaction.create([{
        userId,
        type: 'deposit',
        amount,
        balanceBefore,
        balanceAfter,
        description,
        status: 'completed'
      }], { session });

      await session.commitTransaction();

      return {
        balance: balanceAfter,
        transaction: transaction[0]
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  /**
   * Withdraw funds from user's wallet
   */
  async withdraw(userId, amount, description = 'Withdrawal') {
    if (amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const user = await User.findById(userId).session(session);
      if (!user) {
        throw new Error('User not found');
      }

      const balanceBefore = user.wallet.balance;

      if (balanceBefore < amount) {
        throw new Error('Insufficient balance');
      }

      const balanceAfter = balanceBefore - amount;

      // Update balance
      user.wallet.balance = balanceAfter;
      await user.save({ session });

      // Create transaction record
      const transaction = await Transaction.create([{
        userId,
        type: 'withdraw',
        amount,
        balanceBefore,
        balanceAfter,
        description,
        status: 'completed'
      }], { session });

      await session.commitTransaction();

      return {
        balance: balanceAfter,
        transaction: transaction[0]
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  /**
   * Place a bet (deduct from wallet)
   */
  async placeBet(userId, amount, metadata = {}) {
    if (amount <= 0) {
      throw new Error('Bet amount must be greater than 0');
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const user = await User.findById(userId).session(session);
      if (!user) {
        throw new Error('User not found');
      }

      const balanceBefore = user.wallet.balance;

      if (balanceBefore < amount) {
        throw new Error('Insufficient balance for bet');
      }

      const balanceAfter = balanceBefore - amount;

      // Update balance
      user.wallet.balance = balanceAfter;
      await user.save({ session });

      // Create transaction record
      const transaction = await Transaction.create([{
        userId,
        type: 'bet',
        amount,
        balanceBefore,
        balanceAfter,
        description: `Bet on ${metadata.gameType || 'game'}`,
        metadata,
        status: 'completed'
      }], { session });

      await session.commitTransaction();

      return {
        balance: balanceAfter,
        transaction: transaction[0]
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  /**
   * Record a win (add to wallet)
   */
  async recordWin(userId, amount, metadata = {}) {
    if (amount <= 0) {
      throw new Error('Win amount must be greater than 0');
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const user = await User.findById(userId).session(session);
      if (!user) {
        throw new Error('User not found');
      }

      const balanceBefore = user.wallet.balance;
      const balanceAfter = balanceBefore + amount;

      // Update balance
      user.wallet.balance = balanceAfter;
      await user.save({ session });

      // Create transaction record
      const transaction = await Transaction.create([{
        userId,
        type: 'win',
        amount,
        balanceBefore,
        balanceAfter,
        description: `Won on ${metadata.gameType || 'game'}${metadata.multiplier ? ` (${metadata.multiplier}x)` : ''}`,
        metadata,
        status: 'completed'
      }], { session });

      await session.commitTransaction();

      return {
        balance: balanceAfter,
        transaction: transaction[0]
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }
}

module.exports = new WalletService();

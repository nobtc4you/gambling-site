const express = require('express');
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Admin middleware - checks if user is authenticated AND has admin role
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// All routes require authentication + admin role
router.use(authMiddleware);
router.use(adminMiddleware);

// Routes
router.get('/stats', adminController.getStats);
router.get('/users', adminController.getUsers);
router.get('/transactions', adminController.getTransactions);
router.post('/users/:id/balance', adminController.setUserBalance);
router.post('/users/:id/make-admin', adminController.makeAdmin);
router.post('/withdraw', adminController.withdrawHouseFunds);

module.exports = router;

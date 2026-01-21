const express = require('express');
const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Routes - stats must come before :id to avoid matching 'stats' as an id
router.get('/stats', transactionController.getStats);
router.get('/', transactionController.getTransactions);
router.get('/:id', transactionController.getTransaction);

module.exports = router;

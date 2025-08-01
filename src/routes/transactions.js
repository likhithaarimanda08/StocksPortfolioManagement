const express = require('express');
const { TransactionsController } = require('../controllers/transactions');

const router = express.Router();
const transactionsController = new TransactionsController();

function setTransactionRoutes(app) {
  app.use('/api/transactions', router);

  // GET all transactions
  router.get('/', (req, res) => transactionsController.getTransactions(req, res));

  // POST a new transaction
  router.post('/', (req, res) => transactionsController.addTransaction(req, res));
}

module.exports = { setTransactionRoutes };

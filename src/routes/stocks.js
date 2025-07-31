const express = require('express');
const { StocksController } = require('../controllers/stocks');

const router = express.Router();
const stocksController = new StocksController();

function setStockRoutes(app) {
  app.use('/api/stocks', router);

  router.get('/', (req, res) => stocksController.getStocks(req, res));
  router.post('/', (req, res) => stocksController.addStock(req, res)); // ✅ Correct
}

module.exports = { setStockRoutes };

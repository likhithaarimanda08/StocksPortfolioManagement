const { connectToDatabase } = require('../config/database');

class StocksController {
  constructor() {
    this.init();
  }

  async init() {
    try {
      this.db = await connectToDatabase();
      console.log('StocksController connected to DB');
    } catch (error) {
      console.error('Failed to connect to DB in StocksController:', error);
    }
  }

  // GET all stocks
  async getStocks(req, res) {
    try {
      const [rows] = await this.db.query('SELECT * FROM stocks');
      res.json(rows);
    } catch (error) {
      console.error('Error retrieving stocks:', error);
      res.status(500).json({ message: 'Error retrieving stocks' });
    }
  }

  // POST a new stock
  async addStock(req, res) {
    const {
      symbol,
      name,
      current_price,
      avg_daily_price,
      day_high,
      day_low,
      open_price,
      prev_close_price,
      volume,
      market_cap
    } = req.body;

    try {
      const sql = `
        INSERT INTO stocks (
          symbol, name, current_price, avg_daily_price,
          day_high, day_low, open_price, prev_close_price,
          volume, market_cap
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const [result] = await this.db.query(sql, [
        symbol, name, current_price, avg_daily_price,
        day_high, day_low, open_price, prev_close_price,
        volume, market_cap
      ]);

      res.status(201).json({ message: 'Stock added successfully', stock_id: result.insertId });
    } catch (error) {
      console.error('Error adding stock:', error);
      res.status(500).json({ message: 'Error adding stock' });
    }
  }
}

module.exports = { StocksController };

const { connectToDatabase } = require('../config/database');

class TransactionsController {
  constructor() {
    this.init();
  }

  async init() {
    try {
      this.db = await connectToDatabase();
      console.log('TransactionsController connected to DB');
    } catch (error) {
      console.error('Failed to connect to DB in TransactionsController:', error);
    }
  }

  // GET all transactions
  async getTransactions(req, res) {
    try {
      const [rows] = await this.db.query(`
        SELECT t.transaction_id, u.first_name, u.last_name, s.symbol, s.name AS stock_name,
               t.transaction_type, t.quantity, t.price_per_share, t.total_amount,
               t.transaction_date, t.status
        FROM transactions t
        JOIN users u ON t.user_id = u.user_id
        JOIN stocks s ON t.stock_id = s.stock_id
        ORDER BY t.transaction_date DESC
      `);
      res.json(rows);
    } catch (error) {
      console.error('Error retrieving transactions:', error);
      res.status(500).json({ message: 'Error retrieving transactions' });
    }
  }

  // POST a new transaction
  async addTransaction(req, res) {
    const { user_id, stock_id, transaction_type, quantity, price_per_share, status } = req.body;

    // Basic validation
    if (!user_id || !stock_id || !transaction_type || !quantity || !price_per_share) {
      return res.status(400).json({ message: 'Missing required transaction fields' });
    }

    try {
      const sql = `
        INSERT INTO transactions (
          user_id, stock_id, transaction_type, quantity, price_per_share, status
        ) VALUES (?, ?, ?, ?, ?, ?)
      `;

      const [result] = await this.db.query(sql, [
        user_id, stock_id, transaction_type, quantity, price_per_share, status || 'COMPLETED'
      ]);

      res.status(201).json({ message: 'Transaction added successfully', transaction_id: result.insertId });
    } catch (error) {
      console.error('Error adding transaction:', error);
      res.status(500).json({ message: 'Error adding transaction' });
    }
  }
}

module.exports = { TransactionsController };

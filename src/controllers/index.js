const { connectToDatabase } = require('../config/database'); // Import database connection

class IndexController {
  constructor() {
    this.init();
  }

  async init() {
    try {
      this.db = await connectToDatabase();
      console.log('IndexController connected to DB');
    } catch (error) {
      console.error('Failed to connect to DB in IndexController:', error);
    }
  }

  // Get all users
  async getUsers(req, res) {
    try {
      const [rows] = await this.db.query('SELECT * FROM users');
      res.json(rows);  // Respond with the users in JSON format
    } catch (error) {
      console.error('Error retrieving users:', error);
      res.status(500).json({ message: 'Error retrieving users' });
    }
  }
}

module.exports = { IndexController };

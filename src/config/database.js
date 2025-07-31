const mysql = require('mysql2/promise');

async function connectToDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'n3u3da!',
      database: 'spm1'
    });
    return connection;
  } catch (error) {
    console.error('Error connecting to database:', error);
    throw error;
  }
}

module.exports = { connectToDatabase };

const express = require('express');
const { connectToDatabase } = require('./src/config/database');  // Import database connection
const { setRoutes } = require('./src/routes/index');             // Import user routes
const { setStockRoutes } = require('./src/routes/stocks');  
const { setTransactionRoutes } = require('./src/routes/transactions');     // Import stock routes
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

connectToDatabase()
  .then(() => {
    console.log('Connected to the database');

    setRoutes(app);        // Registers /api/users
    setStockRoutes(app); 
    setTransactionRoutes(app);  // ✅ Registers /api/stocks

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${3000}`);
    });
  })
  .catch(err => {
    console.error('Database connection failed:', err);
    process.exit(1);
  });

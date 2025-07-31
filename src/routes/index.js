const express = require('express');
const { IndexController } = require('../controllers/index');
const router = express.Router();
const indexController = new IndexController();

function setRoutes(app) {
  // All routes inside this router will be prefixed with /api/users
  app.use('/api/users', router);

  // Use arrow function to ensure the correct 'this' context
  router.get('/', (req, res) => indexController.getUsers(req, res));  // Use arrow function for automatic binding
}

module.exports = { setRoutes };

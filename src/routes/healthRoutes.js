const express = require('express');
const router = express.Router();
const healthController = require('../controllers/healthController');

// Route specifically for Nginx/Docker to ping
router.get('/', healthController.getHealthStatus);

module.exports = router;
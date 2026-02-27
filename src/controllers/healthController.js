const db = require('../config/db');

exports.getHealthStatus = async (req, res) => {
  try {
    // Optional: Add a lightweight DB ping here to ensure full stack is healthy
    // await db.query('SELECT 1'); 
    res.status(200).json({ 
      status: 'healthy', 
      timestamp: new Date(),
      message: 'Container is running smoothly.'
    });
  } catch (err) {
    console.error('Health check failed:', err.message);
    res.status(500).json({ status: 'unhealthy', error: 'Database connection failed' });
  }
};
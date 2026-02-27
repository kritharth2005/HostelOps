const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mount Routes
app.use('/api/health', healthRoutes);

// You can add your Hostel/Event routes here later:
// app.use('/api/complaints', complaintRoutes);

module.exports = app;
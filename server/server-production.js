// server-production.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config({ path: '.env.production' });

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: ['https://csjones.co'],
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Serve static files from React build under /finPlan path
app.use('/finPlan', express.static(path.join(__dirname, '..', 'build')));

// API routes under /finPlan/api
app.use('/finPlan/api/auth', require('./routes/auth'));
app.use('/finPlan/api/users', require('./routes/users'));
app.use('/finPlan/api/messages', require('./routes/messages'));
app.use('/finPlan/api/financial-data', require('./routes/financial-data'));
app.use('/finPlan/api/goals', require('./routes/goals'));

// Health check
app.get('/finPlan/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Catch all handler - return React app for any route under /finPlan
app.get('/finPlan/*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'build', 'index.html'));
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Graceful shutdown
const gracefulShutdown = async () => {
    console.log('Shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Application available at: https://csjonse/finPlan`);
    console.log(`API endpoint: https://csjonse/finPlan/api`);
    console.log(`Database connected: ${process.env.DATABASE_URL}`);
});
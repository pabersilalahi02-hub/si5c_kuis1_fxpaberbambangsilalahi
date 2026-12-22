require('dotenv').config();
const express = require('express');
const cors = require('cors'); // 1. Import cors
const connectDB = require('./config/db');

const loggerMiddleware = require('./middlewares/loggerMiddleware');
const notFoundMiddleware = require('./middlewares/notFoundMiddleware');
const errorHandlerMiddleware = require('./middlewares/errorHandlerMiddleware');
const tourRoutes = require('./routes/tourRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
connectDB();

// 2. Aktifkan CORS lengkap agar frontend Vite (localhost:5173) bisa akses GET, POST, PUT, DELETE
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Parsing JSON body
app.use(express.json());

// Logger Middleware
if (typeof loggerMiddleware === 'function') {
  app.use(loggerMiddleware);
}

// Router API Utama
app.use('/api/tours', tourRoutes);
app.use('/api/auth', authRoutes);

// Error Handling Middlewares
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

// Menjalankan Server (Harus di paling bawah)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

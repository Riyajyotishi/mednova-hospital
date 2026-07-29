import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env
dotenv.config({ path: path.join(__dirname, '../.env') });

import app from './app.js';
import connectDB from './config/db.js';

// Handle Uncaught Exceptions
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]:', err.name, err.message);
  console.error(err.stack);
  process.exit(1);
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB & Start Server
connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(
      `[MedNova Server]: Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
    );
    console.log(`[API Base URL]: http://localhost:${PORT}/api/v1`);
  });

  // Handle Unhandled Promise Rejections
  process.on('unhandledRejection', (err) => {
    console.error('[UNHANDLED REJECTION]:', err.name, err.message);
    server.close(() => {
      process.exit(1);
    });
  });
});

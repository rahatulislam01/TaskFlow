import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

// Load the server's own .env before importing modules that read configuration.
dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

const [{ connectDB }, { default: app }] = await Promise.all([
  import('./config/db.js'),
  import('./app.js'),
]);

// 2. Validate environment configuration
if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI environment variable is not defined');
  process.exit(1);
}
for (const key of ['JWT_SECRET', 'CSRF_SECRET']) {
  if (!process.env[key] || process.env[key].length < 32) {
    console.error(`${key} must be configured with at least 32 characters in server/.env`);
    process.exit(1);
  }
}

const PORT = process.env.PORT || 5000;

// 3. Connect to MongoDB Atlas, then start the Express server
connectDB()
  .then(() => {
    // 4. Only after successful connection, start the Express server
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode.`);
    });
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Stop the existing TaskFlow server or choose another PORT in server/.env.`);
      } else {
        console.error('HTTP server failed to start:', error.message);
      }
      process.exit(1);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    console.error('Server startup aborted. Check the MongoDB URI, Atlas network access list, and database user credentials.');
    process.exit(1);
  });

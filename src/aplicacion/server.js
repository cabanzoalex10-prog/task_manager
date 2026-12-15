
import 'dotenv/config';

import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 3000;

const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Graceful shutdown
const shutdown = (signal) => {
  console.log(`${signal} received. Closing server...`);

  server.close((error) => {
    if (error) {
      console.error('Error closing server:', error);
      process.exitCode = 1;
      return;
    }

    console.log('Server closed successfully');
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

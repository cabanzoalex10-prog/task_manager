
import express from 'express';

export const createApp = () => {
  const app = express();

  // Configuración
  app.disable('x-powered-by');

  // Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check
  app.get('/health', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Server is running',
      timestamp: new Date().toISOString()
    });
  });

  return app;
};

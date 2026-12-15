import express from 'express';

class ExpressServerConfig {
  constructor({ port = 3000, routes = [], errorMiddleware = null } = {}) {
    this.port = port;
    this.routes = routes;
    this.errorMiddleware = errorMiddleware;
    this.app = express();

    this.#configureMiddlewares();
    this.#configureRoutes();
    this.#configureErrorHandling();
  }

  #configureMiddlewares() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  #configureRoutes() {
    this.routes.forEach(({ path, router }) => {
      if (path && router) {
        this.app.use(path, router);
      }
    });
  }

  #configureErrorHandling() {
    if (typeof this.errorMiddleware === 'function') {
      this.app.use(this.errorMiddleware);
    }
  }

  getApp() {
    return this.app;
  }

  listen(callback) {
    return this.app.listen(this.port, callback);
  }
}

export default ExpressServerConfig;

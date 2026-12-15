import ExpressConfiguracion from './src/modulos/usuarios/infraestructura/configuracion/ExpressConfiguracion.js
import { buildUserModule } from './src/modules/users/infrastructure/config/container.js';

class App {
  constructor({ port = process.env.PORT || 3000 } = {}) {
    this.port = port;
    this.server = null;
  }

  init() {
    const userModule = buildUserModule();

    this.server = new ExpressServerConfig({
      port: this.port,
      routes: [
        {
          path: '/api/users',
          router: userModule.router,
        },
      ]
    });

    return this.server.getApp();
  }

  start() {
    if (!this.server) {
      this.init();
    }

    return this.server.listen(() => {
      console.log(`Servidor corriendo en el puerto ${this.port}`);
    });
  }
}

const appInstance = new App();
appInstance.start();

export default App;

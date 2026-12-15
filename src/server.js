import app from "./app.js";
import { testConnection } from "./shared/infraestructura/bd/MySQLConecction.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
  const connected = await testConnection();

  if (!connected) {
    console.warn("El servidor iniciará, pero la conexión a MySQL falló.");
  }

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

startServer();

import express from "express";
import {pool} from "./shared/infraestructura/bd/MySQLConecction.js";
import {UsuarioRepositorio}  from "./modulos/usuarios/dominio/repositorios/UsuarioRepositorio.js";
import {CrearUsuario}  from "./modulos/usuarios/aplicacion/CrearUsuario.js";
import {UsuarioControlador}  from "./modulos/usuarios/infraestructura/controladores/UsuarioControlador.js";
import UsuarioRutas from "./modulos/usuarios/infraestructura/rutas/UsuarioRutas.js";
import EstatusRutas from "./modulos/estatus/infraestructura/ruta/EstatusRutas.js";
import {EstatusRepositorio} from "./modulos/estatus/dominio/repositorios/EstatusRepositorio.js"
import {CrearEstatus} from "./modulos/estatus/aplicacion/CrearEstatus.js"
import {EstatusControlador} from "./modulos/estatus/infraestructura/controladores/EstatusControlador.js"
import { TareasRepositorio } from "./modulos/tareas/dominio/repositorios/TareasRepositorios.js";
import { CrearTarea } from "./modulos/tareas/aplicacion/CrearTarea.js";
import { TareaControlador } from "./modulos/tareas/infraestructura/coontroladores/TareaControlador.js";
import {TareaRutas} from "./modulos/estatus/aplicacion/CrearTarea.js"


const app = express();

app.use(express.json());
 const usuario_repositorio = new UsuarioRepositorio(pool);
 const crear_usuario = new CrearUsuario(usuario_repositorio);
 const usuario_controlador = new UsuarioControlador({crearUsuario: crear_usuario});
 const estatus_repositorio = new EstatusRepositorio(pool);
 const crear_estatus = new CrearEstatus(estatus_repositorio);
 const estatus_controlador = new EstatusControlador({crearEstatus: crear_estatus});
 const tareaRepositorio = new TareasRepositorio(pool);
 const crear_tarea = new CrearTarea(tareaRepositorio);
 const tareaControlador = new TareaControlador({crearTarea: crear_tarea});




 app.use("/api/usuarios", UsuarioRutas(usuario_controlador));
app.use("/api/estatus", EstatusRutas(estatus_controlador));
app.use("/api/tarea", TareaRutas(tareaControlador));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
import { Router } from "express";

export default function UsuarioRutas(usuarioControlador) {

    const router = Router();

    router.post("/crearUsuario", usuarioControlador.crear_usuario);



    return router;
}

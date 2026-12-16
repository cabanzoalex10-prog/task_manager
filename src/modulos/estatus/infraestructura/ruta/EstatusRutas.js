import { Router } from "express";

export default function EstatusRutas(estatusControlador) {

    const router = Router();

    router.post("/crearEstatus", estatusControlador.crear_estatus);



    return router;
}

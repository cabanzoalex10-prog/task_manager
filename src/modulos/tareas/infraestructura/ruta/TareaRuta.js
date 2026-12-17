import { Router } from "express";

export default function TareaRutas(tareaControlador) {

    const router = Router();

    router.post("/crearTarea", tareaControlador.crear_tarea);



    return router;
}

export class TareaControlador{
    constructor ({crearTarea:crearTarea}){
        this.crearTarea = crearTarea;
    }
    crear_tarea = async (req,res,next)=> {
        try {
             const tarea = await this.crearTarea.ejecutar(req.body);
            res.status(201).json({
                mensaje: "tarea creado correctamente",
                data: tarea
        });
    } catch (error) {
        next(error);
    }
}
}
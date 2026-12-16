export class EstatusControlador{
    constructor ({crearEstatus:crearEstatus}){
        this.crearEstatus = crearEstatus;
    }
    crear_estatus = async (req,res,next)=> {
        try {
             const estatus = await this.crearEstatus.ejecutar(req.body);
            res.status(201).json({
                mensaje: "estatus creado correctamente",
                data: estatus
        });
    } catch (error) {
        next(error);
    }
}
}
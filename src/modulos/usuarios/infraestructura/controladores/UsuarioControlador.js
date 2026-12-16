export class UsuarioControlador {
    constructor ({crearUsuario:crearUsuario}){
        this.crearUsuario = crearUsuario;
    }
    crear_usuario = async (req,res,next) => {
        try {
            const usuario = await this.crearUsuario.ejecutar(req.body);
            res.status(201).json({
                mensaje: "usuario creado correctamente",
                data: usuario 
            });
            
        } catch (error) {
            next(error);
            
        }
    } 
}
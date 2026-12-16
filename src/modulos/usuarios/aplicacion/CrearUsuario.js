export class CrearUsuario {
    constructor(usuarioRepositorio){
        this.usuarioRepositorio = usuarioRepositorio;
    }
    async ejecutar (usuario){
        return await this.usuarioRepositorio.crear_usuario(usuario);
    }
}
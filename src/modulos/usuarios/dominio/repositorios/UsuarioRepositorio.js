
export class UsuarioRepositorio {
    constructor(pool){
        this.pool = pool;
    }
    
    async crear_usuario (usuario){
        const consulta_sql = "insert into usuarios(nombre_usuario,email,contrasena) values(?,?,?) ";
        const usuario_creado =await this.pool.execute(consulta_sql,[usuario.nombre_usuario,usuario.email,usuario.contrasena]);
        return usuario_creado;
    }
eliminar (id){
    return "exito"
}
actualizar (id){
    return  Usuario
}
obtener_un_usuario (id){
    return Usuario
}
}
export class Usuario {
  constructor({ usuarioId = null, nombre_usuario, email, contrasena }) {
    this.id = usuarioId;
    this.nombre_usuario = nombre_usuario;
    this.email =email;
    this.contrasena =contrasena;
  }
}
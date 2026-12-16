export class Tareas {
  constructor({ Id = null, titulo, descripcion, notas, fecha_inicio, fecha_fin, usuario_id,estatus }) {
    this.id = id;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.notas = notas;
    this.fecha_inicio = fecha_inicio;
    this.fecha_fin = fecha_fin;
    this.usuario_id = usuario_id;
    this.estatus =estatus;
  }
}
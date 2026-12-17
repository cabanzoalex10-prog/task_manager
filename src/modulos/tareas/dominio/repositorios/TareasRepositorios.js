export class TareasRepositorio {
constructor(pool){
    this.pool = pool
        return Tareas;
    }

     async crear_tarea(tarea){
        const consulta_sql = "insert into tarea (titulo,descripcion,notas,fecha_inicio.fecha_fin,usuario_id,estatus) values(?,?,?,?,?,?,?)";
        const tarea_creado = await this.pool.execute(consulta_sql,[tarea.titulo,tarea.descriocion,tarea.notas,tarea.fecha_inicio,tarea.fecha_fin,tarea.usuario_id,tarea.estatus]);
        return tarea_creado;
     }
    }

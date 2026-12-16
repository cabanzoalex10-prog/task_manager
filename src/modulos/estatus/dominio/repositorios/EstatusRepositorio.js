export class EstatusRepositorio {
    constructor(pool){
        this.pool = pool;
    }

    async crear_estatus (estatus){
        const consulta_sql = "insert into estatus (descripcion) values(?)";
        const estatus_creado = await this.pool.execute(consulta_sql,[estatus.descripcion]);
        return estatus_creado;
    }
}

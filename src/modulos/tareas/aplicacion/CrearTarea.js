export class CrearTarea{
    constructor(tareaRepositorio){
        this.tareaRepositorio = tareaRepositorio;
    }
    async ejecutar (tarea){
        return await this.tareaRepositorio.crear_tarea(tarea);
    }
}
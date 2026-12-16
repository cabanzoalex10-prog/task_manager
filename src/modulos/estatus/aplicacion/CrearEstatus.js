export class CrearEstatus{
    constructor(estatusRepositorio){
        this.estatusRepositorio = estatusRepositorio;
    }
    async ejecutar (estatus){
        return await this.estatusRepositorio.crear_estatus(estatus);
    }
}
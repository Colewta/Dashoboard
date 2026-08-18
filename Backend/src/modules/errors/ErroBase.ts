export class ErroBase {
    constructor(erro: Error, message: string) {
        this.erro = erro;
        this.message = message;
    }
}
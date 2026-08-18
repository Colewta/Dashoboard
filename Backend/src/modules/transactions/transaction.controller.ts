import { validadorTransacao } from "./transaction.service.js";
import type { TransactionModel } from "./transaction.types.js";

export class Transaction {
    private dados: TransactionModel;

    constructor(dados: TransactionModel) {
        this.dados = dados;
    }

    validaTransacao(): void {
        
    }
}
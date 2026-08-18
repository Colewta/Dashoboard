import { Router } from "express";
import type { TransactionModel } from "./transaction.types.js";
import { randomUUID } from "node:crypto";

function findTransactionIndex(transactions: TransactionModel[], id: string) {
    return transactions.findIndex(transaction => transaction.id === id);
}

export const transactionRoutes = Router();
const transactions: TransactionModel[] = [];

//Rota GET
transactionRoutes.get('/', (req, res) => {
    return res.status(200).json(transactions);
});

// Rota POST
transactionRoutes.post('/', (req, res) => {
    const {
        type,
        description,
        category,
        value,
        date
    } = req.body;

    const transaction: TransactionModel = {
        id: randomUUID(),
        type,
        description,
        category,
        value,
        date
    }

    transactions.push(transaction);

    return res.status(201).json(transaction);
});

// Rota PATCH
transactionRoutes.patch('/:id', (req, res) => {
    const { id } = req.params;
    const update = req.body;
    const index = findTransactionIndex(transactions, id);

    
});

// Rota DELETE
transactionRoutes.delete('/:id', (req, res) => {
    const { id } = req.params;
    const index = findTransactionIndex(transactions, id);

    if(index === -1) {
        return res.status(404).json({
            message: 'Transação não encontrada.'
        });
    }

    transactions.splice(index, 1);
});
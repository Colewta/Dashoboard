import express from 'express';
import cors from 'cors';
import { transactionRoutes } from './modules/transactions/transaction.routes.js';

export const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    return res.json({ message: 'Backend rodando' });
});

app.use('/transactions', transactionRoutes);
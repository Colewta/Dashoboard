export type TransactionModel = {
    id: string;
    type: 'entrada' | 'saida';
    description: string;
    category: string;
    value: number;
    date: string;
}
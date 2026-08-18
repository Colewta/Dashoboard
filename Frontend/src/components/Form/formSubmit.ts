// Function to submit the form on http://localhost:3333/transactions
export async function formSubmit(
    type: string,
    description: string,
    category: string,
    valor: string,
    date: string
) {
    const value = Number(
        valor
            .replace(/\./g, "")
            .replace(",", ".")
    );
    
    const transaction = {
        type,
        description,
        category,
        value,
        date
    }

    try{
        const response = await fetch('http://localhost:3333/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transaction)
        });

        if(!response.ok) {
            throw new Error('Erro ao cadastrar transação!');
        }

        const transactionCreated = await response.json();

        console.log('Transação cadastrada: ', transactionCreated);
    }
    catch(err) {
        console.error(err);
    }
};

// This field formats the cents on the form "value" field, making it easier for the user to read
export const formatarValor = (valorDigitado: string) => {
    const apenasNumeros = valorDigitado.replace(/\D/g, "");

    if (!apenasNumeros) {
        return "";
    }

    const valorEmCentavos = Number(apenasNumeros) / 100;

    return valorEmCentavos.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};
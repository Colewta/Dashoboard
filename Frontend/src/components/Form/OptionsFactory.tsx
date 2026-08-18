import {
    categoriasEntradas,
    entradas,
    categoriasSaidas,
    saidas
} from "./EntradasSaidas";

import styles from "./Form.module.css";

interface OptionProps {
    opcao: "entrada" | "saida";
    value: string;
    onChange: (categoria: string) => void;
}

const OptionsFactory = ({
    opcao,
    value,
    onChange
}: OptionProps) => {
    const categorias =
        opcao === "entrada"
            ? categoriasEntradas
            : categoriasSaidas;

    const lista =
        opcao === "entrada"
            ? entradas
            : saidas;

    return (
        <select
            className={styles.select}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            required
        >
            <option value="" disabled>
                Selecione uma categoria
            </option>

            {categorias.map((categoria) => (
                <optgroup
                    className={styles.optgroup}
                    key={categoria.categoria}
                    label={`${categoria.icone} ${categoria.categoria}`}
                >
                    {lista
                        .filter(
                            (item) =>
                                item.categoria === categoria.categoria
                        )
                        .map((item) => (
                            <option
                                className={styles.option}
                                key={item.nome}
                                value={item.nome}
                            >
                                {`${item.icone} ${item.nome}`}
                            </option>
                        ))}
                </optgroup>
            ))}
        </select>
    );
};

export default OptionsFactory;
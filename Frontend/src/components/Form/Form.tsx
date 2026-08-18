import { useState, type SyntheticEvent } from 'react';
import styles from './Form.module.css';
import OptionsFactory from './OptionsFactory';
import ModalPortal from '../../ModalPortal';
import { formatDateInput } from '../../utils/trataData';
import { formatarValor, formSubmit } from './formSubmit';

interface FormProps {
    onClose: () => void
}

const Form = ({onClose}: FormProps) => {
    const [tipo, setTipo] = useState<'entrada' | 'saida'>('entrada');
    const [descricao, setDescricao] = useState('');
    const [categoria, setCategoria] = useState('');
    const [valor, setValor] = useState('');
    const [data, setData] = useState<string>(formatDateInput(new Date()));

    const [mouseDownInside, setMouseDownInside] = useState(false);

    function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
        event.preventDefault();
        formSubmit(tipo, descricao, categoria, valor, data);
        onClose();
    }

    return (
        <ModalPortal>
            <div
                className={styles.overlay}
                onMouseDown={() => setMouseDownInside(false)}
                onClick={() => {
                    if(!mouseDownInside) onClose();
                }}
            >
                <form
                    onSubmit={handleSubmit}
                    className={styles.form}
                    onMouseDown={e => {
                        e.stopPropagation();
                        setMouseDownInside(true);
                    }}
                >
                    <div className={styles.formHeader}>
                        <h1 className={styles.formTitle}>Nova Transação</h1>
                        <button type='button' onClick={onClose} className={styles.btnX}>X</button>
                    </div>

                    <div className={styles.inputLabel}>
                        <label className={styles.label}>Tipo</label>
                        <div className={styles.btnInOut}>
                            <button
                                type='button'
                                onClick={() => setTipo('entrada')}
                                className={`${styles.btnIn} ${styles.btnForm} ${
                                    tipo === 'entrada' ? styles.btnInActive : ''
                                }`}
                            >Entrada</button>

                            <button
                                type='button'
                                onClick={() => setTipo('saida')}
                                className={`${styles.btnOut} ${styles.btnForm} ${
                                    tipo === 'saida' ? styles.btnOutActive : ''
                                }`}
                            >Saída</button>
                        </div>
                    </div>

                    <div className={styles.inputLabel}>
                        <label htmlFor='description' className={styles.label}>Descrição</label>
                        <input
                            value={descricao}
                            onChange={e => setDescricao(e.target.value)}
                            placeholder='Ex: Salário, Aluguel, Compras...'
                            id='description'
                            type='text'
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.inputLabel}>
                        <label className={styles.label}>Categoria</label>
                        <OptionsFactory
                            opcao={tipo}
                            value={categoria}
                            onChange={setCategoria}
                        />
                    </div>

                    <div className={styles.moneyInput}>
                        <label htmlFor='valor' className={styles.label}>Valor</label>
                        <div className={styles.divValor}>
                            <span className={styles.prefix}>R$</span>
                            <input
                                value={valor}
                                onChange={(event) => {
                                    setValor(formatarValor(event.target.value));
                                }}
                                placeholder='0,00'
                                id='valor'
                                type='text'
                                className={`${styles.inputValor}`}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.inputLabel}>
                        <label htmlFor='date' className={styles.label}>Data</label>
                        <input
                            className={`${styles.date} ${styles.input}`}
                            id='date'
                            type='date'
                            value={data}
                            onChange={e => setData(e.target.value)}
                            required
                        />    
                    </div>

                    <div className={styles.footer}>
                        <button
                            type='button'
                            onClick={onClose}
                            className={`${styles.btnFooter} ${styles.btnCancela}`}
                        >Cancelar</button>

                        <button
                            className={`${styles.btnFooter} ${
                                tipo === 'entrada' ? styles.btnInActive : styles.btnOutActive
                            }`}
                            type='submit'
                        >Salvar</button>
                    </div>
                </form>
            </div>
        </ModalPortal>
    )
}

export default Form;
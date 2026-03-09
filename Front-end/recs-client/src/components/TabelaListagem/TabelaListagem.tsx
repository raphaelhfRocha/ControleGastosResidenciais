/* eslint-disable @typescript-eslint/no-explicit-any */
import '../../App.css';

interface Column {
    key: string;
    header: string;
    render?: (value: any, row: any) => React.ReactNode;
}

interface TabelaListagemProps {
    titulo: string;
    colunas: Column[];
    dados: any[];
    onEditar?: (item: any) => void;
    onExcluir?: (item: any) => void;
    mostrarAcoes?: boolean;
    caminhoNovo?: string;
    textoBotaoNovo?: string;
}

function TabelaListagem({ titulo, colunas, dados, onEditar, onExcluir, mostrarAcoes }: TabelaListagemProps) {
    const exibirAcoes = mostrarAcoes ?? Boolean(onEditar || onExcluir);

    return (
        <div className="tabela-container">
            <h2>{titulo}</h2>

            {dados.length === 0 ? (
                <p className="sem-dados">Nenhum registro encontrado.</p>
            ) : (
                <table className="tabela-listagem">
                    <thead>
                        <tr>
                            {colunas.map(col => (
                                <th key={col.key}>{col.header}</th>
                            ))}
                            {exibirAcoes && <th>Acoes</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {dados.map((item, index) => (
                            <tr key={item.id || index}>
                                {colunas.map(col => (
                                    <td key={col.key}>
                                        {col.render
                                            ? col.render(item[col.key], item)
                                            : item[col.key]}
                                    </td>
                                ))}
                                {exibirAcoes && (
                                    <td className="acoes">
                                        {onEditar && (
                                            <button
                                                className="btn-editar"
                                                onClick={() => onEditar(item)}
                                                title="Editar"
                                            >
                                                Editar
                                            </button>
                                        )}
                                        {onExcluir && (
                                            <button
                                                className="btn-excluir"
                                                onClick={() => onExcluir(item)}
                                                title="Excluir"
                                            >
                                                Excluir
                                            </button>
                                        )}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TabelaListagem;

import { useEffect, useMemo, useState } from 'react';
import '../../App.css';
import TabelaListagem from '../../components/TabelaListagem/TabelaListagem';
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import { getAllTransacoes } from '../../api/transacaoService';
import { getAllPessoas } from '../../api/pessoaService';
import { getAllCategorias } from '../../api/categoriaService';
import type { Transacao } from '../../types/Transacao';
import type { Pessoa } from '../../types/Pessoa';
import type { Categoria } from '../../types/Categoria';

function ListagemTransacaoPage() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [transacoesResponse, pessoasResponse, categoriasResponse] = await Promise.all([
          getAllTransacoes(),
          getAllPessoas(),
          getAllCategorias()
        ]);

        setTransacoes(transacoesResponse);
        setPessoas(pessoasResponse);
        setCategorias(categoriasResponse);
      } catch (error) {
        console.error('Erro ao carregar listagem de transacoes:', error);
        setErro('Nao foi possivel carregar os dados. Verifique se a API esta em execucao.');
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
  }, []);

  const nomePessoaPorId = useMemo(() => {
    return new Map<number, string>(
      pessoas.map((pessoa) => [pessoa.id, pessoa.nome])
    );
  }, [pessoas]);

  const descricaoCategoriaPorId = useMemo(() => {
    return new Map<number, string>(
      categorias.map((categoria) => [categoria.id, categoria.descricao])
    );
  }, [categorias]);

  if (loading) {
    return (
      <div>
        <BotaoVoltar />
        <div>Carregando...</div>
      </div>
    );
  }

  if (erro) {
    return (
      <div>
        <BotaoVoltar />
        <div>{erro}</div>
      </div>
    );
  }

  return (
    <div>
      <BotaoVoltar />
      <TabelaListagem
        titulo="Listagem de Transacoes"
        colunas={[
          {
            key: 'id',
            header: 'ID'
          },
          {
            key: 'descricao',
            header: 'Descricao'
          },
          {
            key: 'valor',
            header: 'Valor',
            render: (value) => Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
          },
          {
            key: 'tipo',
            header: 'Tipo'
          },
          {
            key: 'idCategoria',
            header: 'Categoria',
            render: (_value, row) => descricaoCategoriaPorId.get(Number(row.idCategoria)) ?? 'Categoria nao encontrada'
          },
          {
            key: 'idPessoa',
            header: 'Pessoa',
            render: (_value, row) => nomePessoaPorId.get(Number(row.idPessoa)) ?? 'Pessoa nao encontrada'
          }
        ]}
        dados={transacoes}
        mostrarAcoes={false}
      />
    </div>
  );
}

export default ListagemTransacaoPage;

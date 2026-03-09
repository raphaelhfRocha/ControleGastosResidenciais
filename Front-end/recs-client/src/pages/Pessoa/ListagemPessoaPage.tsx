import { useEffect, useState } from 'react';
import '../../App.css';
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import TabelaListagem from '../../components/TabelaListagem/TabelaListagem';
import ModalEditarPessoa from '../../components/ModalEditarPessoa/ModalEditarPessoa';
import type { Pessoa } from '../../types/Pessoa';
import { getAllPessoas, editarPessoa as editarPessoaService, excluirPessoa as excluirPessoaService } from '../../api/pessoaService';

function ListagemPessoaPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [loading, setLoading] = useState(true);
  const [pessoaEmEdicao, setPessoaEmEdicao] = useState<Pessoa | null>(null);

  useEffect(() => {
    const carregarPessoas = async () => {
      try {
        const dados = await getAllPessoas();
        setPessoas(dados);
      } catch (error) {
        console.log('Erro ao carregar pessoas:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarPessoas();
  }, []);

  const salvarEdicaoPessoa = async (pessoa: Pessoa): Promise<void> => {
    const pessoaAtualizada = await editarPessoaService(pessoa.id, pessoa);
    setPessoas((prev) =>
      prev.map((item) => (item.id === pessoa.id ? pessoaAtualizada : item))
    );
  };

  const excluirPessoa = async (id: number) => {
    try {
      await excluirPessoaService(id);
      setPessoas((prev) => prev.filter((pessoa) => pessoa.id !== id));
    } catch (error) {
      console.log('Erro ao excluir pessoa: ', error);
    }
  }
  const handleEditar = (pessoa: Pessoa) => {
    setPessoaEmEdicao(pessoa);
  };

  const handleFecharModal = () => {
    setPessoaEmEdicao(null);
  };

  const handleExcluir = async (pessoa: Pessoa) => {
    await excluirPessoa(pessoa.id);
  };

  if (loading) {
    return (
      <div>
        <BotaoVoltar />
        <div>Carregando...</div>
      </div>
    );
  }

  return (
    <div>
      <BotaoVoltar />
      <TabelaListagem
        titulo='Listagem de Pessoas'
        colunas={[
          {
            key: 'id',
            header: 'Id'
          },
          {
            key: 'nome',
            header: 'Nome'
          },
          {
            key: 'idade',
            header: 'Idade'
          }
        ]}
        dados={pessoas}
        onEditar={handleEditar}
        onExcluir={handleExcluir}
      />
      <ModalEditarPessoa
        pessoa={pessoaEmEdicao}
        onSalvar={salvarEdicaoPessoa}
        onFechar={handleFecharModal}
      />
    </div>
  );
}

export default ListagemPessoaPage;

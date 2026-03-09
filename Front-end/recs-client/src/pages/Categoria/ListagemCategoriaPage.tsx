import { useEffect, useState } from 'react';
import '../../App.css';
import TabelaListagem from '../../components/TabelaListagem/TabelaListagem';
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import type { Categoria } from '../../types/Categoria';
import { getAllCategorias } from '../../api/categoriaService';

function ListagemCategoriaPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarCategorias = async () => {
      try {
        const dados = await getAllCategorias();
        setCategorias(dados);
      } catch (error) {
        console.error('Erro ao carregar categorias:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarCategorias();
  }, []);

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
        titulo="Listagem de Categorias"
        colunas={[
          {
            key: 'id',
            header: 'Id'
          },
          {
            key: 'descricao',
            header: 'Descricao'
          },
          {
            key: 'finalidade',
            header: 'Finalidade'
          }
        ]}
        dados={categorias}
        mostrarAcoes={false}
      />
    </div>
  );
}

export default ListagemCategoriaPage;

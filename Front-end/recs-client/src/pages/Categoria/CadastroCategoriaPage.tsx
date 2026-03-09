/* eslint-disable @typescript-eslint/no-explicit-any */
import '../../App.css'
import FormCadastro from '../../components/FormCadastro/FormCadastro';
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import type { Categoria } from '../../types/Categoria';
import { cadastrarCategoria } from '../../api/categoriaService';

function CadastroCategoriaPage() {
  return (
    <div>
      <BotaoVoltar />
      <FormCadastro
        titulo="Cadastro de categoria"
        campos={[
          {
            name: 'descricao',
            label: 'Descrição',
            type: 'text',
            required: true
          },
          {
            name: 'finalidade',
            label: 'Finalidade',
            type: 'select',
            options: [
              {
                value: 'Despesa',
                label: 'Despesa'
              },
              {
                value: 'Receita',
                label: 'Receita'
              },
              {
                value: 'Ambas',
                label: 'Ambas'
              }
            ],
            required: true
          }
        ]}
        onSubmit={(data: any) =>
          cadastrarCategoria(data as Categoria)}
      />
    </div>
  )
}

export default CadastroCategoriaPage;

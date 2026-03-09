/* eslint-disable @typescript-eslint/no-explicit-any */
import { cadastrarPessoa } from '../../api/pessoaService';
import '../../App.css'
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import FormCadastro from '../../components/FormCadastro/FormCadastro';
import type { Pessoa } from '../../types/Pessoa';

function CadastroPessoaPage() {
  return (
    <div>
      <BotaoVoltar />
      <FormCadastro
        titulo="Cadastro de pessoa"
        campos={[
          {
            name: 'nome',
            label: 'Nome',
            type: 'text',
            required: true
          },
          {
            name: 'idade',
            label: 'Idade',
            type: 'number',
            required: true
          }
        ]}
        onSubmit={(data: any) =>
          cadastrarPessoa(data as Pessoa)}
      />
    </div>
  )
}

export default CadastroPessoaPage;

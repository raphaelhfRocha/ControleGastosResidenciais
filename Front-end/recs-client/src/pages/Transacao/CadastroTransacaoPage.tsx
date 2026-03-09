/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import { cadastrarTransacao } from '../../api/transacaoService';
import { getAllCategorias } from '../../api/categoriaService';
import { getAllPessoas } from '../../api/pessoaService';
import '../../App.css'
import FormCadastro from '../../components/FormCadastro/FormCadastro';
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import type { Transacao } from '../../types/Transacao';
import type { Categoria } from '../../types/Categoria';
import type { Pessoa } from '../../types/Pessoa';

const normalizarTexto = (valor: string): string => valor.trim().toLowerCase();

const categoriaCompativelComTipo = (finalidade: string, tipo: string): boolean => {
  const finalidadeNormalizada = normalizarTexto(finalidade);
  const tipoNormalizado = normalizarTexto(tipo);

  if (finalidadeNormalizada === 'ambas') {
    return true;
  }

  return finalidadeNormalizada === tipoNormalizado;
};

function CadastroTransacaoPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [carregandoDados, setCarregandoDados] = useState(true);
  const [tipoSelecionado, setTipoSelecionado] = useState('');
  const [pessoaMenorDeIdadeSelecionada, setPessoaMenorDeIdadeSelecionada] = useState(false);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [categoriasResponse, pessoasResponse] = await Promise.all([
          getAllCategorias(),
          getAllPessoas()
        ]);

        setCategorias(categoriasResponse);
        setPessoas(pessoasResponse);
      } catch (error) {
        console.log('Erro ao carregar categorias e pessoas:', error);
      } finally {
        setCarregandoDados(false);
      }
    };

    carregarDados();
  }, []);

  const handleSubmit = async (data: any) => {
    const pessoaSelecionada = pessoas.find((pessoa) => pessoa.id === Number(data.idPessoa));
    const pessoaEhMenorDeIdade = pessoaSelecionada != null && Number(pessoaSelecionada.idade) < 18;
    const valorTransacao = Number(data.valor);

    if (pessoaEhMenorDeIdade && normalizarTexto(String(data.tipo)) !== 'despesa') {
      alert('Para menores de idade, apenas transacoes do tipo Despesa sao permitidas.');
      return;
    }

    if (!Number.isFinite(valorTransacao) || valorTransacao <= 0) {
      alert('Informe um valor de transacao maior que zero.');
      return;
    }

    const transacao: Transacao = {
      id: 0,
      descricao: String(data.descricao),
      valor: valorTransacao,
      tipo: String(data.tipo),
      idCategoria: Number(data.idCategoria),
      idPessoa: Number(data.idPessoa)
    };

    await cadastrarTransacao(transacao);
  };

  const categoriasCompativeis = !tipoSelecionado
    ? []
    : categorias.filter((categoria) => categoriaCompativelComTipo(categoria.finalidade, tipoSelecionado));

  const opcoesTipo = pessoaMenorDeIdadeSelecionada
    ? [
      {
        value: 'Despesa',
        label: 'Despesa'
      }
    ]
    : [
      {
        value: 'Despesa',
        label: 'Despesa'
      },
      {
        value: 'Receita',
        label: 'Receita'
      }
    ];

  if (carregandoDados) {
    return (
      <div>
        <BotaoVoltar />
        <div>Carregando categorias e pessoas...</div>
      </div>
    );
  }

  return (
    <div>
      <BotaoVoltar />
      <FormCadastro
        titulo="Cadastro de transação"
        campos={[
          {
            name: 'descricao',
            label: 'Descrição',
            type: 'text',
            required: true
          },
          {
            name: 'valor',
            label: 'Valor',
            type: 'number',
            required: true,
            min: 0.01,
            step: 0.01
          },
          {
            name: 'tipo',
            label: 'Tipo',
            type: 'select',
            required: true,
            options: opcoesTipo
          },
          {
            name: 'idCategoria',
            label: 'Categoria',
            type: 'select',
            required: true,
            disabled: !tipoSelecionado,
            options: categoriasCompativeis.map((categoria) => ({
              value: categoria.id,
              label: categoria.descricao
            }))
          },
          {
            name: 'idPessoa',
            label: 'Pessoa',
            type: 'select',
            required: true,
            options: pessoas.map((pessoa) => ({
              value: pessoa.id,
              label: pessoa.nome
            }))
          },
        ]}
        onSubmit={handleSubmit}
        onFieldChange={(name, value, formData) => {
          if (name === 'idPessoa') {
            const pessoaSelecionada = pessoas.find((pessoa) => pessoa.id === Number(value));
            const pessoaEhMenorDeIdade = pessoaSelecionada != null && Number(pessoaSelecionada.idade) < 18;
            setPessoaMenorDeIdadeSelecionada(pessoaEhMenorDeIdade);

            if (!pessoaEhMenorDeIdade) {
              return;
            }

            if (normalizarTexto(String(formData.tipo)) === 'receita') {
              setTipoSelecionado('');
              return {
                ...formData,
                tipo: '',
                idCategoria: ''
              };
            }

            return;
          }

          if (name !== 'tipo') {
            return;
          }

          const novoTipo = String(value);
          setTipoSelecionado(novoTipo);

          const categoriaSelecionada = categorias.find(
            (categoria) => categoria.id === Number(formData.idCategoria)
          );

          if (!categoriaSelecionada) {
            return;
          }

          if (!categoriaCompativelComTipo(categoriaSelecionada.finalidade, novoTipo)) {
            return {
              ...formData,
              idCategoria: ''
            };
          }
        }}
      />
    </div>
  )
}

export default CadastroTransacaoPage;

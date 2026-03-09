import { useEffect, useMemo, useState } from 'react';
import '../../App.css';
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';
import { getAllPessoas } from '../../api/pessoaService';
import { getAllTransacoes } from '../../api/transacaoService';
import type { Pessoa } from '../../types/Pessoa';
import type { Transacao } from '../../types/Transacao';

type LinhaTotalPessoa = {
  id: number;
  nome: string;
  receitas: number;
  despesas: number;
  saldo: number;
};

type TotaisGerais = {
  receitas: number;
  despesas: number;
  saldo: number;
};

const normalizarTexto = (valor: string): string =>
  valor.trim().toLowerCase();

const formatarMoeda = (valor: number): string =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function ConsultaTotaisPorPessoa() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [pessoasResponse, transacoesResponse] = await Promise.all([
          getAllPessoas(),
          getAllTransacoes()
        ]);

        setPessoas(pessoasResponse);
        setTransacoes(transacoesResponse);
      } catch (error) {
        console.error('Erro ao carregar consulta de totais por pessoa:', error);
        setErro('Nao foi possivel carregar os dados. Verifique se a API esta em execucao.');
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
  }, []);

  const linhas = useMemo<LinhaTotalPessoa[]>(() => {
    const acumuladoPorPessoa = new Map<number, { receitas: number; despesas: number }>();

    transacoes.forEach((transacao) => {
      const atual = acumuladoPorPessoa.get(transacao.idPessoa) ?? { receitas: 0, despesas: 0 };
      const tipoNormalizado = normalizarTexto(transacao.tipo);

      if (tipoNormalizado === 'receita') {
        atual.receitas += Number(transacao.valor);
      } else if (tipoNormalizado === 'despesa') {
        atual.despesas += Number(transacao.valor);
      }

      acumuladoPorPessoa.set(transacao.idPessoa, atual);
    });

    return pessoas.map((pessoa) => {
      const totais = acumuladoPorPessoa.get(pessoa.id) ?? { receitas: 0, despesas: 0 };
      const saldo = totais.receitas - totais.despesas;

      return {
        id: pessoa.id,
        nome: pessoa.nome,
        receitas: totais.receitas,
        despesas: totais.despesas,
        saldo
      };
    });
  }, [pessoas, transacoes]);

  const totalGeral = useMemo<TotaisGerais>(() => {
    return linhas.reduce(
      (acumulado, linha) => ({
        receitas: acumulado.receitas + linha.receitas,
        despesas: acumulado.despesas + linha.despesas,
        saldo: acumulado.saldo + linha.saldo
      }),
      { receitas: 0, despesas: 0, saldo: 0 }
    );
  }, [linhas]);

  return (
    <div>
      <BotaoVoltar />

      <div className="tabela-container">
        <h2>Totais por pessoa</h2>

        {loading && <p>Carregando...</p>}
        {!loading && erro && <p className="sem-dados">{erro}</p>}

        {!loading && !erro && linhas.length === 0 && (
          <p className="sem-dados">Nenhuma pessoa cadastrada.</p>
        )}

        {!loading && !erro && linhas.length > 0 && (
          <table className="tabela-listagem">
            <thead>
              <tr>
                <th>Pessoa</th>
                <th>Total de receitas</th>
                <th>Total de despesas</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((linha) => (
                <tr key={linha.id}>
                  <td>{linha.nome}</td>
                  <td>{formatarMoeda(linha.receitas)}</td>
                  <td>{formatarMoeda(linha.despesas)}</td>
                  <td>{formatarMoeda(linha.saldo)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th>Total geral</th>
                <th>{formatarMoeda(totalGeral.receitas)}</th>
                <th>{formatarMoeda(totalGeral.despesas)}</th>
                <th>{formatarMoeda(totalGeral.saldo)}</th>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  );
}

export default ConsultaTotaisPorPessoa;

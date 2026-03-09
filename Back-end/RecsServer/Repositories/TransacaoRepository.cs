using Microsoft.EntityFrameworkCore;
using RecsServer.Data;
using RecsServer.Models;

namespace RecsServer.Repositories
{
    public class TransacaoRepository : ITransacaoRepository
    {
        private readonly ApplicationDbContext _context;

        public TransacaoRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Transacao>> GetAllTransacoes()
        {
            return await _context.Transacao.ToListAsync();
        }

        public async Task<Transacao> CadastrarTransacao(Transacao transacao)
        {
            var pessoa = await _context.Pessoa.FirstOrDefaultAsync(p => p.Id == transacao.IdPessoa);
            var categoria = await _context.Categoria.FirstOrDefaultAsync(c => c.Id == transacao.IdCategoria);

            if (pessoa == null || categoria == null)
            {
                throw new ArgumentException("Pessoa ou categoria informada não existe.");
            }

            if (transacao.Valor <= 0)
            {
                throw new ArgumentException("Valor da transação deve ser maior que zero.");
            }

            if (!ValidacaoTipoTransacao(transacao.Tipo))
            {
                throw new ArgumentException("Tipo da transação inválido. Use Despesa ou Receita.");
            }

            if (!ValidacaoFinalidadeCategoria(categoria!.Finalidade))
            {
                throw new ArgumentException("Finalidade da categoria inválida. Use Despesa, Receita ou Ambas.");
            }

            if (!CategoriaEhCompativelComTipo(categoria.Finalidade, transacao.Tipo))
            {
                throw new ArgumentException("Finalidade da categoria incompatível com o tipo da transação.");
            }

            var tipoNormalizado = Normalizar(transacao.Tipo);
            if (pessoa.Idade < 18 && tipoNormalizado != "despesa")
            {
                throw new ArgumentException("Pessoa menor de idade só pode lançar despesa.");
            }

            _context.Transacao.Add(transacao);
            await _context.SaveChangesAsync();
            return transacao;
        }

        private static Boolean ValidacaoTipoTransacao(String valor)
        {
            var valorNormalizado = Normalizar(valor);
            return valorNormalizado is "despesa" or "receita";
        }

        private static Boolean ValidacaoFinalidadeCategoria(String valor)
        {
            var valorNormalizado = Normalizar(valor);
            return valorNormalizado is "despesa" or "receita" or "ambas";
        }

        private static Boolean CategoriaEhCompativelComTipo(String finalidadeCategoria, String tipoTransacao)
        {
            var finalidadeNormalizada = Normalizar(finalidadeCategoria);
            var tipoNormalizado = Normalizar(tipoTransacao);

            if (finalidadeNormalizada == "ambas")
            {
                return true;
            }

            return finalidadeNormalizada == tipoNormalizado;
        }

        private static string Normalizar(string valor)
        {
            return string.IsNullOrWhiteSpace(valor)
                ? string.Empty
                : valor.Trim().ToLowerInvariant();
        }
    }
}

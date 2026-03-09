using RecsServer.Models;

namespace RecsServer.Repositories
{
    public interface ITransacaoRepository
    {
        Task<IEnumerable<Transacao>> GetAllTransacoes();
        Task<Transacao> CadastrarTransacao(Transacao transacao);
    }
}

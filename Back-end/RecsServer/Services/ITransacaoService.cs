using RecsServer.Models;

namespace RecsServer.Services
{
    public interface ITransacaoService
    {
        Task<IEnumerable<Transacao>> GetAllTransacoes();
        Task<Transacao> CadastrarTransacao(Transacao transacao);
    }
}

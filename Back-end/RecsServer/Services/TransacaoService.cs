using RecsServer.Models;
using RecsServer.Repositories;

namespace RecsServer.Services
{
    public class TransacaoService : ITransacaoService
    {
        private readonly HttpClient _httpClient;
        private readonly ITransacaoRepository _transacaoRepository;

        public TransacaoService(HttpClient httpClient, ITransacaoRepository transacaoRepository)
        {
            _httpClient = httpClient;
            _transacaoRepository = transacaoRepository;
        }

        public async Task<IEnumerable<Transacao>> GetAllTransacoes()
        {
            return await _transacaoRepository.GetAllTransacoes();
        }

        public async Task<Transacao> CadastrarTransacao(Transacao transacao)
        {
            await _transacaoRepository.CadastrarTransacao(transacao);
            return transacao;
        }
    }
}

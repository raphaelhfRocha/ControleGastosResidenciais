using RecsServer.Models;

namespace RecsServer.Services
{
    public interface IPessoaService
    {
        Task<IEnumerable<Pessoa>> GetAllPessoas();
        Task<Pessoa> CadastrarPessoa(Pessoa pessoa);
        Task EditarPessoa(Int32 id, Pessoa pessoa);
        Task ExcluirPessoa(Int32 id);
    }
}

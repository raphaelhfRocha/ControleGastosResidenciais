using RecsServer.Models;

namespace RecsServer.Repositories
{
    public interface IPessoaRepository
    {
        Task<IEnumerable<Pessoa>> GetAllPessoas();
        Task<Pessoa> CadastrarPessoa(Pessoa pessoa);
        Task EditarPessoa(Int32 id, Pessoa pessoa);
        Task<Boolean> ExcluirPessoa(Int32 id);
    }
}

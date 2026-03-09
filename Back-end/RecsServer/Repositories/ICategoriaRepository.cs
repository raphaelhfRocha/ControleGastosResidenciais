using RecsServer.Models;

namespace RecsServer.Repositories
{
    public interface ICategoriaRepository
    {
        Task<IEnumerable<Categoria>> GetAllCategorias();
        Task<Categoria> CadastrarCategoria(Categoria categoria);
    }
}

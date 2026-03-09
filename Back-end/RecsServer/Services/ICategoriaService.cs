using RecsServer.Models;

namespace RecsServer.Services
{
    public interface ICategoriaService
    {
        Task<IEnumerable<Categoria>> GetAllCategorias();
        Task<Categoria> CadastrarCategoria(Categoria categoria);
    }
}

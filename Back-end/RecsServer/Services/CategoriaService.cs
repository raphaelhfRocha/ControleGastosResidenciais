using RecsServer.Models;
using RecsServer.Repositories;

namespace RecsServer.Services
{
    public class CategoriaService : ICategoriaService
    {
        private readonly HttpClient _httpClient;
        private readonly ICategoriaRepository _categoriaRepository;

        public CategoriaService(HttpClient httpClient, ICategoriaRepository categoriaRepository)
        {
            _httpClient = httpClient;
            _categoriaRepository = categoriaRepository;
        }

        public async Task<IEnumerable<Categoria>> GetAllCategorias()
        {
            return await _categoriaRepository.GetAllCategorias();
        }

        public async Task<Categoria> CadastrarCategoria(Categoria categoria)
        {
            if (String.IsNullOrWhiteSpace(categoria.Descricao))
            {
                throw new ArgumentException("A descrição da categoria é obrigatória.");
            }
            if (String.IsNullOrWhiteSpace(categoria.Finalidade))
            {
                throw new ArgumentException("A finalidade da categoria é obrigatória.");
            }
            if (!ValidacaoFinalidadeCategoria(categoria.Finalidade))
            {
                throw new ArgumentException("Finalidade inválida. Use Despesa, Receita ou Ambas.");
            }

            await _categoriaRepository.CadastrarCategoria(categoria);
            return categoria;
        }

        private static Boolean ValidacaoFinalidadeCategoria(String valor)
        {
            var valorNormalizado = Normalizar(valor);
            return valorNormalizado is "despesa" or "receita" or "ambas";
        }

        private static String Normalizar(String valor)
        {
            return String.IsNullOrWhiteSpace(valor)
                ? String.Empty
                : valor.Trim().ToLowerInvariant();
        }
    }
}

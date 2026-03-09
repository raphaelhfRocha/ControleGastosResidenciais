using Microsoft.EntityFrameworkCore;
using RecsServer.Data;
using RecsServer.Models;

namespace RecsServer.Repositories
{
    public class CategoriaRepository : ICategoriaRepository
    {
        private readonly ApplicationDbContext _context;

        public CategoriaRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Categoria>> GetAllCategorias()
        {
            return await _context.Categoria.ToListAsync();
        }

        public async Task<Categoria> CadastrarCategoria(Categoria categoria)
        {
            _context.Categoria.Add(categoria);
            await _context.SaveChangesAsync();
            return categoria;
        }
    }
}

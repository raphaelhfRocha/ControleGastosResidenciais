using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RecsServer.Data;
using RecsServer.Models;
using System.Threading.Tasks;

namespace RecsServer.Repositories
{
    public class PessoaRepository : IPessoaRepository
    {
        private readonly ApplicationDbContext _context;

        public PessoaRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Pessoa>> GetAllPessoas()
        {
            return await _context.Pessoa.ToListAsync();
        }

        public async Task<Pessoa> CadastrarPessoa(Pessoa pessoa)
        {
            _context.Pessoa.Add(pessoa);
            await _context.SaveChangesAsync();
            return pessoa;
        }

        public async Task EditarPessoa(Int32 id, Pessoa pessoa)
        {
            var pessoaExiste = await _context.Pessoa.FindAsync(id);
            if (pessoaExiste == null)
            {
                throw new KeyNotFoundException("Pessoa não encontrada.");
            }

            pessoaExiste.Nome = pessoa.Nome;
            pessoaExiste.Idade = pessoa.Idade;

            _context.Entry(pessoaExiste).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task<Boolean> ExcluirPessoa(Int32 id)
        {
            var pessoa = await _context.Pessoa.FindAsync(id);
         
            if(pessoa == null)
            {
                throw new KeyNotFoundException("Pessoa não encontrada.");
            }

            _context.Pessoa.Remove(pessoa);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

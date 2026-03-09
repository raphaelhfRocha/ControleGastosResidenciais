using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using RecsServer.Models;
using RecsServer.Repositories;

namespace RecsServer.Services
{
    public class PessoaService : IPessoaService
    {
        private readonly HttpClient _httpClient;
        private readonly IPessoaRepository _pessoaRepository;

        public PessoaService(HttpClient httpClient, IPessoaRepository pessoaRepository)
        {
            _httpClient = httpClient;
            _pessoaRepository = pessoaRepository;
        }

        public async Task<IEnumerable<Pessoa>> GetAllPessoas()
        {
            return await _pessoaRepository.GetAllPessoas();
        }

        public async Task<Pessoa> CadastrarPessoa(Pessoa pessoa)
        {
            if(String.IsNullOrWhiteSpace(pessoa.Nome))
            {
                throw new ArgumentException("O nome da pessoa é obrigatório.");
            }

            await _pessoaRepository.CadastrarPessoa(pessoa);
            return pessoa;
        }

        public async Task EditarPessoa(Int32 id, Pessoa pessoa)
        {
            if (String.IsNullOrWhiteSpace(pessoa.Nome))
            {
                throw new ArgumentException("O nome da pessoa é obrigatório.");
            }

            await _pessoaRepository.EditarPessoa(id, pessoa);
        }

        public async Task ExcluirPessoa(Int32 id)
        {
            await _pessoaRepository.ExcluirPessoa(id);
        }
    }
}

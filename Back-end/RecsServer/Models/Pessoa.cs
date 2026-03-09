using System.Text.Json.Serialization;

using System.Runtime.CompilerServices;

namespace RecsServer.Models
{
    public class Pessoa
    {
        private Int32 _id;
        private String _nome;
        private Int32 _idade;
        private ICollection<Transacao>? _transacoes;

        public Int32 Id { get => GetId(); set => SetId(value); }
        public String Nome { get => GetNome(); set => SetNome(value); }
        public Int32 Idade { get => GetIdade(); set => SetIdade(value); }
        public ICollection<Transacao>? Transacoes { get => GetTransacoes(); set => SetTransacoes(value); }

        private Int32 GetId()
        {
            return _id;
        }
        private void SetId(Int32 value)
        {
            _id = value;
        }
        private String GetNome()
        {
            return _nome;
        }
        private void SetNome(String value)
        {
            _nome = value;
        }
        private Int32 GetIdade()
        {
            return _idade;
        }
        private void SetIdade(Int32 value)
        {
            _idade = value;
        }
        private ICollection<Transacao>? GetTransacoes()
        {
            return _transacoes;
        }
        private void SetTransacoes(ICollection<Transacao>? value)
        {
            _transacoes = value;
        }
    }
}

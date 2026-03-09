namespace RecsServer.Models
{
    public class Categoria
    {
        private Int32 _id;
        private String _descricao;
        private String _finalidade;
        private ICollection<Transacao>? _transacoes;

        public Int32 Id { get => GetId(); set => SetId(value); }
        public String Descricao { get => GetDescricao(); set => SetDescricao(value); }
        public String Finalidade { get => GetFinalidade(); set => SetFinalidade(value); }
        public ICollection<Transacao>? Transacoes { get => GetTransacoes(); set => SetTransacoes(value); }

        private Int32 GetId()
        {
            return _id;
        }
        private void SetId(Int32 value)
        {
            _id = value;
        }
        private String GetDescricao()
        {
            return _descricao;
        }
        private void SetDescricao(String value)
        {
            _descricao = value;
        }
        private String GetFinalidade()
        {
            return _finalidade;
        }
        private void SetFinalidade(String value)
        {
            _finalidade = value;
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

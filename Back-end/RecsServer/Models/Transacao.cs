namespace RecsServer.Models
{
    public class Transacao
    {
        private Int32 _id;
        private String _descricao;
        private Decimal _valor;
        private String _tipo;
        private Categoria? _categoria;
        private Int32 _idCategoria;
        private Pessoa? _pessoa;
        private Int32 _idPessoa;
        
        public Int32 Id { get => GetId(); set => SetId(value); }
        public String Descricao { get => GetDescricao(); set => SetDescricao(value); }
        public Decimal Valor { get => GetValor(); set => SetValor(value); }
        public String Tipo { get => GetTipo(); set => SetTipo(value); }
        public Categoria? Categoria { get => GetCategoria(); set => SetCategoria(value); }
        public Int32 IdCategoria { get => GetIdCategoria(); set => SetIdCategoria(value); }
        public Pessoa? Pessoa { get => GetPessoa(); set => SetPessoa(value); }
        public Int32 IdPessoa { get => GetIdPessoa(); set => SetIdPessoa(value); }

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
        private Decimal GetValor()
        {
            return _valor;
        }
        private void SetValor(Decimal value)
        {
            _valor = value;
        }
        private String GetTipo()
        {
            return _tipo;
        }
        private void SetTipo(String value)
        {
            _tipo = value;
        }
        private Categoria? GetCategoria()
        {
            return _categoria;
        }
        private void SetCategoria(Categoria? value)
        {
            _categoria = value;
        }
        private Int32 GetIdCategoria()
        {
            return _idCategoria;
        }
        private void SetIdCategoria(Int32 value)
        {
            _idCategoria = value;
        }
        private Pessoa? GetPessoa()
        {
            return _pessoa;
        }
        private void SetPessoa(Pessoa? value)
        {
            _pessoa = value;
        }
        private Int32 GetIdPessoa()
        {
            return _idPessoa;
        }
        private void SetIdPessoa(Int32 value)
        {
            _idPessoa = value;
        }
    }
}

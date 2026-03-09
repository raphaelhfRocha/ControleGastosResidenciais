import { Link } from 'react-router-dom';
import '../../App.css'
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';

function TransacaoPage() {
  return (
    <div>
      <div className="header">
        <BotaoVoltar />
        <h1>Transação</h1>
      </div>
      <div className="main-content">
        <Link to="/transacao/cadastro-transacao">
          <button>Cadastro de transações</button>
        </Link>
        <Link to="/transacao/listagem-transacao">
          <button>Listagem de transações</button>
        </Link>
      </div>
    </div>
  )
}

export default TransacaoPage;

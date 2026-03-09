import { Link } from 'react-router-dom';
import '../../App.css'
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';

function PessoaPage() {
  return (
    <div>
      <div className="header">
        <BotaoVoltar />
        <h1>Pessoas</h1>
      </div>
      <div className="main-content">
        <Link to="/pessoa/cadastro-pessoa">
          <button>Cadastro de pessoas</button>
        </Link>
        <Link to="/pessoa/listagem-pessoa">
          <button>Listagem de pessoas</button>
        </Link>
        <Link to="/pessoa/consulta-totais-pessoa">
          <button>Consulta totais por pessoa</button>
        </Link>
      </div>
    </div>
  )
}

export default PessoaPage;

import '../../App.css'
import { Link } from 'react-router-dom'
import BotaoVoltar from '../../components/BotaoVoltar/BotaoVoltar';

function CategoriaPage() {
  return (
    <div>
      <div className="header">
        <BotaoVoltar />
        <h1>Categoria</h1>
      </div>
      <div className="main-content">
        <Link to="/categoria/cadastro-categoria">
          <button>Cadastro de categorias</button>
        </Link>
        <Link to="/categoria/listagem-categoria">
          <button>Listagem de categorias</button>
        </Link>
        <Link to="/categoria/consulta-totais-categoria">
          <button>Consulta totais por categoria</button>
        </Link>
      </div>
    </div>
  )
}

export default CategoriaPage;

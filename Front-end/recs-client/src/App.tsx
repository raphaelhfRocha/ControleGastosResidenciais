import './App.css'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div>
      <div className="header">
        <h1>Controle de gastos residenciais</h1>
      </div>
      <div className="main-content">
        <Link to="/categoria">
          <button>Categoria</button>
        </Link>
        <Link to="/pessoa">
          <button>Pessoa</button>
        </Link>
        <Link to="/transacao">
          <button>Transação</button>
        </Link>
      </div>
    </div>
  )
}

export default App;

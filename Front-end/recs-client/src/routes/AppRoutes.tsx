import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "../App";
import CategoriaPage from "../pages/Categoria/CategoriaPage";
import PessoaPage from "../pages/Pessoa/PessoaPage";
import TransacaoPage from "../pages/Transacao/TransacaoPage"
import CadastroCategoriaPage from "../pages/Categoria/CadastroCategoriaPage";
import ListagemCategoriaPage from "../pages/Categoria/ListagemCategoriaPage";
import ListagemPessoaPage from "../pages/Pessoa/ListagemPessoaPage";
import CadastroTransacaoPage from "../pages/Transacao/CadastroTransacaoPage";
import ListagemTransacaoPage from "../pages/Transacao/ListagemTransacaoPage";
import CadastroPessoaPage from "../pages/Pessoa/CadastroPessoaPage";
import ConsultaTotaisPorCategoria from "../pages/Categoria/ConsultaTotaisPorCategoria";
import ConsultaTotaisPorPessoa from "../pages/Pessoa/ConsultaTotaisPorPessoa";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/categoria" element={<CategoriaPage />} />
                <Route path="/categoria/cadastro-categoria" element={<CadastroCategoriaPage />} />
                <Route path="/categoria/listagem-categoria" element={<ListagemCategoriaPage />} />
                <Route path="/categoria/consulta-totais-categoria" element={<ConsultaTotaisPorCategoria />} />
                <Route path="/pessoa" element={<PessoaPage />} />
                <Route path="/pessoa/cadastro-pessoa" element={<CadastroPessoaPage />} />
                <Route path="/pessoa/listagem-pessoa" element={<ListagemPessoaPage />} />
                <Route path="/pessoa/consulta-totais-pessoa" element={<ConsultaTotaisPorPessoa />} />
                <Route path="/transacao" element={<TransacaoPage />} />
                <Route path="/transacao/cadastro-transacao" element={<CadastroTransacaoPage />} />
                <Route path="/transacao/listagem-transacao" element={<ListagemTransacaoPage />} />
            </Routes>
        </BrowserRouter>
    )
}
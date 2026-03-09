import { useEffect, useState } from 'react';
import '../../App.css';
import type { Pessoa } from '../../types/Pessoa';

interface ModalEditarPessoaProps {
  pessoa: Pessoa | null;
  onSalvar: (pessoa: Pessoa) => Promise<void>;
  onFechar: () => void;
}

function ModalEditarPessoa({ pessoa, onSalvar, onFechar }: ModalEditarPessoaProps) {
  const [formEdicao, setFormEdicao] = useState({
    nome: '',
    idade: ''
  });
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);

  useEffect(() => {
    if (!pessoa) {
      setFormEdicao({ nome: '', idade: '' });
      return;
    }

    setFormEdicao({
      nome: pessoa.nome,
      idade: String(pessoa.idade)
    });
  }, [pessoa]);

  const handleChangeEdicao = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormEdicao((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSalvarEdicao = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!pessoa) {
      return;
    }

    const nome = formEdicao.nome.trim();
    const idade = Number(formEdicao.idade);

    if (!nome || Number.isNaN(idade) || idade < 0) {
      return;
    }

    try {
      setSalvandoEdicao(true);
      await onSalvar({
        ...pessoa,
        nome,
        idade
      });
      onFechar();
    } catch (error) {
      console.log('Erro ao salvar ediçao da pessoa: ', error);
    } finally {
      setSalvandoEdicao(false);
    }
  };

  if (!pessoa) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <h2>Editar pessoa</h2>
        <form onSubmit={handleSalvarEdicao} className="form-cadastro">
          <div className="form-group">
            <label htmlFor="id-edicao">Id</label>
            <input
              id="id-edicao"
              type="number"
              value={pessoa.id}
              readOnly
            />
          </div>

          <div className="form-group">
            <label htmlFor="nome-edicao">
              Nome
              <span className="obrigatorio">*</span>
            </label>
            <input
              id="nome-edicao"
              name="nome"
              type="text"
              value={formEdicao.nome}
              onChange={handleChangeEdicao}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="idade-edicao">
              Idade
              <span className="obrigatorio">*</span>
            </label>
            <input
              id="idade-edicao"
              name="idade"
              type="number"
              min={0}
              value={formEdicao.idade}
              onChange={handleChangeEdicao}
              required
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn-primary" disabled={salvandoEdicao}>
              {salvandoEdicao ? 'Salvando...' : 'Salvar'}
            </button>
            <button type="button" className="btn-secondary" onClick={onFechar} disabled={salvandoEdicao}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalEditarPessoa;

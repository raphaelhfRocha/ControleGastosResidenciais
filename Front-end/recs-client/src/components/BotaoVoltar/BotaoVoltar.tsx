import { useNavigate } from 'react-router-dom';
import '../../App.css';

interface BotaoVoltarProps {
  voltarPara?: string;
  label?: string;
}

function BotaoVoltar({ voltarPara = '/', label = 'Voltar' }: BotaoVoltarProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate(voltarPara);
  };

  return (
    <button type="button" className="btn-voltar" onClick={handleBack}>
      {label}
    </button>
  );
}

export default BotaoVoltar;

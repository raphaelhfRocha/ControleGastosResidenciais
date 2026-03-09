import { useState } from 'react';
import '../../App.css';

interface FormField {
    name: string;
    label: string;
    type: 'text' | 'number' | 'select';
    options?: { value: string | number; label: string }[];
    readonly?: boolean;
    disabled?: boolean;
    required?: boolean;
    min?: number;
    step?: number;
}

interface FormCadastroProps {
    titulo: string;
    campos: FormField[];
    onSubmit: (data: Record<string, string | number>) => void;
    onFieldChange?: (
        name: string,
        value: string | number,
        formData: Record<string, string | number>
    ) => Record<string, string | number> | void;
    onCancel?: () => void;
    textoBotao?: string;
}

function FormCadastro({ titulo, campos, onSubmit, onFieldChange, onCancel, textoBotao = 'Cadastrar' }: FormCadastroProps) {
    const [formData, setFormData] = useState<Record<string, string | number>>(() => {
        const initialData: Record<string, string | number> = {};
        campos.forEach(campo => {
            initialData[campo.name] = '';
        });
        return initialData;
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const nextFormData = {
                ...prev,
                [name]: value
            };

            const updatedFormData = onFieldChange?.(name, value, nextFormData);
            return updatedFormData ?? nextFormData;
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="form-container">
            <h2>{titulo}</h2>
            <form onSubmit={handleSubmit} className="form-cadastro">
                {campos.map(campo => (
                    <div key={campo.name} className="form-group">
                        <label htmlFor={campo.name}>
                            {campo.label}
                            {campo.required && <span className="obrigatorio">*</span>}
                        </label>

                        {campo.type === 'select' ? (
                            <select
                                id={campo.name}
                                name={campo.name}
                                value={formData[campo.name]}
                                onChange={handleChange}
                                disabled={campo.disabled}
                                required={campo.required}
                            >
                                <option value="">Selecione...</option>
                                {campo.options?.map(opt => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <input
                                type={campo.type}
                                id={campo.name}
                                name={campo.name}
                                value={formData[campo.name]}
                                readOnly={campo.readonly}
                                disabled={campo.disabled}
                                onChange={handleChange}
                                required={campo.required}
                                min={campo.min}
                                step={campo.step}
                            />
                        )}
                    </div>
                ))}

                <div className="form-buttons">
                    <button type="submit" className="btn-primary">{textoBotao}</button>
                    {onCancel && (
                        <button type="button" className="btn-secondary" onClick={onCancel}>
                            Cancelar
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default FormCadastro;


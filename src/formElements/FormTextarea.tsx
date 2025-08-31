import React from 'react';
import { FormField } from './types';
import ValidateArgument from '../components/ValidateArgument';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormTextareaProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormTextarea: React.FC<FormTextareaProps> = ({ label, rules, value, onChange }) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className="mb-3">
            <label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="form-label">
                {label}
            </label>

            <textarea
                className="form-control"
                id={label.toLowerCase().replace(/\s+/g, '-')}
                value={value}
                onChange={handleChange}
                placeholder={`Enter ${label.toLowerCase()}`}
                rows={4}
                style={{ resize: 'vertical' }}
            />

            <ValidateArgument value={value} rules={rules} />
        </div>
    );
};

export default FormTextarea;

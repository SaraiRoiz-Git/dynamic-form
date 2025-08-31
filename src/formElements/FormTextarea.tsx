import React from 'react';
import { debounce } from 'lodash';
import { FormField } from './types';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormTextareaProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormTextarea: React.FC<FormTextareaProps> = ({ label, rules, value, onChange }) => {
    const debouncedOnChange = debounce(onChange, 1500);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        debouncedOnChange(e.target.value);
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
        </div>
    );
};

export default FormTextarea;

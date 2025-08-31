import React from 'react';
import { debounce } from 'lodash';
import { FormField } from './types';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormNumberProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormNumber: React.FC<FormNumberProps> = ({ label, rules, value, onChange }) => {
    const debouncedOnChange = debounce(onChange, 1500);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        debouncedOnChange(e.target.value);
    };

    return (
        <div className="mb-3">
            <label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="form-label">
                {label}
            </label>

            <input
                type="number"
                className="form-control"
                id={label.toLowerCase().replace(/\s+/g, '-')}
                value={value}
                onChange={handleChange}
                placeholder={`Enter ${label.toLowerCase()}`}
                min="0"
                step="1"
            />
        </div>
    );
};

export default FormNumber;

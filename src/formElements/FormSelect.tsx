import React from 'react';
import { debounce } from 'lodash';
import { FormField, FormFieldOption } from './types';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormSelectProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormSelect: React.FC<FormSelectProps> = ({ label, rules, value, onChange, options }) => {
    const debouncedOnChange = debounce(onChange, 1500);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        debouncedOnChange(e.target.value);
    };

    return (
        <div className="mb-3">
            <label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="form-label">
                {label}
            </label>

            <select
                className="form-select"
                id={label.toLowerCase().replace(/\s+/g, '-')}
                value={value}
                onChange={handleChange}
            >
                <option value="">Select {label.toLowerCase()}</option>
                {options && options.map((option: FormFieldOption, index: number) => (
                    <option key={index} value={option.value}>
                        {option.key}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FormSelect;

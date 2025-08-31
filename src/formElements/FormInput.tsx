import React, { useState } from 'react';
import { FormField } from './types';
import ValidateArgument from '../components/ValidateArgument';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormInputProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormInput: React.FC<FormInputProps> = ({ label, rules, value, onChange }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    const handleFocus = () => {
        setIsFocused(true);
    };

    return (
        <div className="mb-3">
            <label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="form-label">
                {label}
            </label>

            <input
                type="text"
                className="form-control"
                id={label.toLowerCase().replace(/\s+/g, '-')}
                value={value}
                onChange={handleChange}
                onFocus={handleFocus}
                placeholder={`Enter ${label.toLowerCase()}`}
            />
            <ValidateArgument value={value} rules={rules} isFocused={isFocused} />
        </div>
    );
};

export default FormInput;

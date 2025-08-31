import React, { useState } from 'react';
import { FormField } from './types';
import ValidateArgument from '../components/ValidateArgument';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormNumberProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormNumber: React.FC<FormNumberProps> = ({ label, rules, value, onChange }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        // Keep focus state true once it's been focused
        // This ensures validation stays visible after 2 seconds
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
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder={`Enter ${label.toLowerCase()}`}
                min="0"
                step="1"
            />

            <ValidateArgument value={value} rules={rules} fieldType="input_number" isFocused={isFocused} />
        </div>
    );
};

export default FormNumber;

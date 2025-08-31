import React, { useState } from 'react';
import { FormField, FormFieldOption } from './types';
import ValidateArgument from '../components/ValidateArgument';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormSelectProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormSelect: React.FC<FormSelectProps> = ({ label, rules, value, onChange, options = [] }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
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

            <select
                className="form-select"
                id={label.toLowerCase().replace(/\s+/g, '-')}
                value={value}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
            >
                <option value="">Select {label.toLowerCase()}</option>
                {options && options.map((option: FormFieldOption, index: number) => (
                    <option key={index} value={option.value}>
                        {option.key}
                    </option>
                ))}
            </select>

            <ValidateArgument value={value} rules={rules} isFocused={isFocused} />
        </div>
    );
};

export default FormSelect;

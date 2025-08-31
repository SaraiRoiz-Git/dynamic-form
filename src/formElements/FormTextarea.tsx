import React, { useState } from 'react';
import { FormField } from './types';
import ValidateArgument from './ValidateArgument';
import 'bootstrap/dist/css/bootstrap.min.css';

interface FormTextareaProps extends FormField {
    value: string;
    onChange: (value: string) => void;
}

const FormTextarea: React.FC<FormTextareaProps> = ({ label, rules, value, onChange }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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

            <textarea
                className="form-control"
                id={label.toLowerCase().replace(/\s+/g, '-')}
                value={value}
                onChange={handleChange}
                onFocus={handleFocus}
                placeholder={`Enter ${label.toLowerCase()}`}
                rows={4}
               
            />

            <ValidateArgument value={value} rules={rules} isFocused={isFocused} />
        </div>
    );
};

export default FormTextarea;

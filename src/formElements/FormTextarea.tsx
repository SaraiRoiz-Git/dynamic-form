import React, { useState } from 'react';
import { FormField } from './types';
import ValidateArgument from '../components/ValidateArgument';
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

    const handleBlur = () => {
        // Keep focus state true once it's been focused
        // This ensures validation stays visible after 2 seconds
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
                onBlur={handleBlur}
                placeholder={`Enter ${label.toLowerCase()}`}
                rows={4}
                style={{ resize: 'vertical' }}
            />

            <ValidateArgument value={value} rules={rules} isFocused={isFocused} />
        </div>
    );
};

export default FormTextarea;

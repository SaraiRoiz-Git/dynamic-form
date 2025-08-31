import React, { useState } from 'react';
import { FormFieldRules } from './types';
import { FormValidator } from './FormValidator';

interface ValidateArgumentProps {
    value: string;
    rules: FormFieldRules;
    fieldType?: string;
    isFocused: boolean;
}

const ValidateArgument: React.FC<ValidateArgumentProps> = ({ value, rules, fieldType, isFocused }) => {
    const [shouldShow, setShouldShow] = useState(false);

    React.useEffect(() => {
        if (isFocused && !shouldShow) {
            const timer = setTimeout(() => {
                setShouldShow(true);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [isFocused, shouldShow]);

    if (!shouldShow) {
        return null;
    }

    const mockField = {
        type: fieldType || 'input',
        label: 'field',
        rules: rules,
        options: []
    };

    const errorMessage = FormValidator.getFieldError(mockField, value);

    if (!errorMessage) {
        return null;
    }

    return (
        <div className="mt-1">
            <div className="text-danger">
                *{errorMessage}
            </div>
        </div>
    );
};

export default ValidateArgument;

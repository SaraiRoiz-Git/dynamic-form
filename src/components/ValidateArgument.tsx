import React, { useState } from 'react';
import { FormFieldRules } from '../formElements/types';

interface ValidateArgumentProps {
    value: string;
    rules: FormFieldRules;
    fieldType?: string;
    isFocused: boolean;
}

const ValidateArgument: React.FC<ValidateArgumentProps> = ({ value, rules, fieldType, isFocused }) => {
    const [shouldShow, setShouldShow] = useState(false);

    // Show validation 2 seconds after focus
    React.useEffect(() => {
        if (isFocused && !shouldShow) {
            const timer = setTimeout(() => {
                setShouldShow(true);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [isFocused, shouldShow]);

    const validationChecks = [
        {
            condition: rules.required?.value && !value.trim(),
            message: rules.required?.error_message
        },
        {
            condition: rules.min?.value && value.length > 0 && (
                fieldType === 'input_number'
                    ? parseFloat(value) < rules.min.value
                    : value.length < rules.min.value
            ),
            message: rules.min?.error_message?.replace('{{value}}', rules.min.value.toString())
        },
        {
            condition: rules.max?.value && value.length > 0 && (
                fieldType === 'input_number'
                    ? parseFloat(value) > rules.max.value
                    : value.length > rules.max.value
            ),
            message: rules.max?.error_message?.replace('{{value}}', rules.max.value.toString())
        },
        {
            condition: rules.regex?.value && value && !new RegExp(rules.regex.value).test(value),
            message: rules.regex?.error_message
        }
    ];

    const errors = validationChecks
        .filter(check => check.condition)
        .map(check => check.message)
        .filter(Boolean) as string[];

    // Only show validation if 2 seconds have passed since focus
    if (!shouldShow) {
        return null;
    }

    return (
        <div >
            {errors.length > 0 && (
                <div className="mt-1">
                    {errors.map((error, index) => (
                        <div key={index} className="text-danger">
                            *{error}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ValidateArgument;

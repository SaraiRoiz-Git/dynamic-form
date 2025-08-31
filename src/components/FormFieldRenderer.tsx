import React from 'react';
import { FormInput, FormSelect, FormNumber, FormTextarea } from '../formElements';
import { FormField } from '../formElements/types';

interface FormFieldRendererProps {
    field: FormField;
    value: string;
    onChange: (value: string) => void;
}

export const FormFieldRenderer: React.FC<FormFieldRendererProps> = ({ field, value, onChange }) => {
    const commonProps = {
        key: field.label.toLowerCase().replace(/\s+/g, '_'),
        type: field.type,
        label: field.label,
        rules: field.rules,
        value: value,
        onChange: onChange
    };

    switch (field.type) {
        case 'input':
            return <FormInput {...commonProps} />;
        case 'input_number':
            return <FormNumber {...commonProps} />;
        case 'select':
            return <FormSelect {...commonProps} options={field.options || []} />;
        case 'textarea':
            return <FormTextarea {...commonProps} />;
        default:
            return <FormInput {...commonProps} />;
    }
};

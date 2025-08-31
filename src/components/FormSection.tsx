import React from 'react';
import { FormField } from '../formElements/types';
import { FormFieldRenderer } from './FormFieldRenderer';

interface FormSectionProps {
    section: any;
    getFieldValue: (field: FormField) => string;
    handleInputChange: (fieldName: string, value: string) => void;
}

export const FormSection: React.FC<FormSectionProps> = ({ section, getFieldValue, handleInputChange }) => {
    return (
        <div>
            {section.title && <h4 className="mb-3">{section.title}</h4>}
            {section.fields && section.fields.map((field: FormField) => (
                <FormFieldRenderer
                    key={field.label.toLowerCase().replace(/\s+/g, '_')}
                    field={field}
                    value={getFieldValue(field)}
                    onChange={(value) => handleInputChange(field.label.toLowerCase().replace(/\s+/g, '_'), value)}
                />
            ))}
        </div>
    );
};

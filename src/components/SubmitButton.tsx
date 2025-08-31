import React from 'react';
import { FormValidator } from '../formElements/FormValidator';

interface FormSection {
    title?: string;
    fields: any[];
}

interface SubmitButtonProps {
    formData: Record<string, string>;
    formFields: FormSection[];
    onSubmit: () => void;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({ formData, formFields, onSubmit }) => {
    const isValid = FormValidator.validateForm(formData, formFields);

    return (
        <div className="mt-4 text-center">
            <button
                type="button"
                className={`btn ${isValid ? 'btn-primary' : 'btn-secondary'}`}
                onClick={onSubmit}
                disabled={!isValid}
            >
                Submit
            </button>
        </div>
    );
};

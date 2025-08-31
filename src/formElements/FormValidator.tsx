import { FormField } from './types';

export const FormValidator = {
    validateField: (field: FormField, value: string): boolean => {
        const rules = field.rules || {};

        // Required field
        if (rules.required?.value && !value.trim()) return false;

        // Min validation - use length for text, value for numbers
        if (rules.min?.value && value.length > 0) {
            if (field.type === 'input_number') {
                const numValue = parseFloat(value);
                if (numValue < rules.min.value) return false;
            } else {
                if (value.length < rules.min.value) return false;
            }
        }

        // Max validation - use length for text, value for numbers
        if (rules.max?.value && value.length > 0) {
            if (field.type === 'input_number') {
                const numValue = parseFloat(value);
                if (numValue > rules.max.value) return false;
            } else {
                if (value.length > rules.max.value) return false;
            }
        }

        // Regex
        if (rules.regex?.value && value && !new RegExp(rules.regex.value).test(value)) return false;

        return true;
    },

    getFieldError: (field: FormField, value: string): string => {
        const rules = field.rules || {};

        // Required field
        if (rules.required?.value && !value.trim()) {
            return rules.required.error_message;
        }

        // Min validation
        if (rules.min?.value && value.length > 0) {
            if (field.type === 'input_number') {
                const numValue = parseFloat(value);
                if (numValue < rules.min.value) {
                    return rules.min.error_message?.replace('{{value}}', rules.min.value.toString()) || '';
                }
            } else {
                if (value.length < rules.min.value) {
                    return rules.min.error_message?.replace('{{value}}', rules.min.value.toString()) || '';
                }
            }
        }

        // Max validation
        if (rules.max?.value && value.length > 0) {
            if (field.type === 'input_number') {
                const numValue = parseFloat(value);
                if (numValue > rules.max.value) {
                    return rules.max.error_message?.replace('{{value}}', rules.max.value.toString()) || '';
                }
            } else {
                if (value.length > rules.max.value) {
                    return rules.max.error_message?.replace('{{value}}', rules.max.value.toString()) || '';
                }
            }
        }

        // Regex
        if (rules.regex?.value && value && !new RegExp(rules.regex.value).test(value)) {
            return rules.regex.error_message;
        }

        return '';
    },

    validateForm: (formData: Record<string, string>, formFields: any[]): boolean => {
        for (const section of formFields) {
            for (const field of section.fields || []) {
                const fieldName = field.label.toLowerCase().replace(/\s+/g, '_');
                const value = formData[fieldName] || '';
                if (!FormValidator.validateField(field, value)) return false;
            }
        }
        return true;
    }
};

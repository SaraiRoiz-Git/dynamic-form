import React from 'react';

interface FormDataModalProps {
    isOpen: boolean;
    onClose: () => void;
    formData: Record<string, string>;
}

export const FormDataModal: React.FC<FormDataModalProps> = ({ isOpen, onClose, formData }) => {
    if (!isOpen) return null;

    return (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex align-items-center justify-content-center" onClick={onClose}>
            <div className="bg-white rounded p-4 w-25">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3 className="m-0">Form Data</h3>
                    <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
                </div>
                <div className="mb-3">
                    {Object.entries(formData).map(([fieldName, value]) => (
                        <div key={fieldName} className="mb-2">
                            <strong>{fieldName}:</strong> {value || 'Empty'}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

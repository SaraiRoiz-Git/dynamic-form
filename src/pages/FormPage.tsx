import React, { useState } from 'react';
import { useFormFields } from '../api/useFormFields';
import { useFormLogic } from '../hooks/useFormLogic';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { FormContent } from '../formElements/FormContent';
import { FormDataModal } from '../components/FormDataModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormPage: React.FC = () => {
    const { data, loading, error, refetch } = useFormFields();
    const { formData, getFieldValue, handleInputChange } = useFormLogic(data || []);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = () => {
        console.log('Form submitted successfully!');
        console.log('Form data:', formData);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    if (loading) {
        return <LoadingState />;
    }

    if (error) {
        return <ErrorState error={error} onRetry={refetch} />;
    }

    return (
        <>
            <FormContent
                data={data || []}
                formData={formData}
                getFieldValue={getFieldValue}
                handleInputChange={handleInputChange}
                onSubmit={handleSubmit}
            />

            <FormDataModal
                isOpen={isModalOpen}
                onClose={closeModal}
                formData={formData}
            />
        </>
    );
};

export default FormPage;
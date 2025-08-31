import React from 'react';
import { useFormFields } from '../api/useFormFields';
import { useFormLogic } from '../hooks/useFormLogic';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { FormContent } from '../formElements/FormContent';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormPage: React.FC = () => {
    const { data, loading, error, refetch } = useFormFields();
    const { formData, getFieldValue, handleInputChange } = useFormLogic(data || []);

    const handleSubmit = () => {
    };

    if (loading) {
        return <LoadingState />;
    }

    if (error) {
        return <ErrorState error={error} onRetry={refetch} />;
    }

    return (
        <FormContent
            data={data || []}
            formData={formData}
            getFieldValue={getFieldValue}
            handleInputChange={handleInputChange}
            onSubmit={handleSubmit}
        />
    );
};

export default FormPage;
import React from 'react';
import { useFormFields } from '../api/useFormFields';
import { useFormLogic } from '../hooks/useFormLogic';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { FormContent } from '../components/FormContent';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormPage: React.FC = () => {
    const { data, loading, error, refetch } = useFormFields();
    const { getFieldValue, handleInputChange } = useFormLogic(data || []);

    if (loading) {
        return <LoadingState />;
    }

    if (error) {
        return <ErrorState error={error} onRetry={refetch} />;
    }

    return (
        <FormContent
            data={data || []}
            getFieldValue={getFieldValue}
            handleInputChange={handleInputChange}
        />
    );
};

export default FormPage;
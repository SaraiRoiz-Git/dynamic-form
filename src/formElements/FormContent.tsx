import React from 'react';
import { Card, CardHeader, CardBody } from '../components/Card';
import { FormSection } from './FormSection';
import { SubmitButton } from '../components/SubmitButton';
import { FormField } from './types';

interface FormContentProps {
    data: any[];
    formData: Record<string, string>;
    getFieldValue: (field: FormField) => string;
    handleInputChange: (fieldName: string, value: string) => void;
    onSubmit: () => void;
}

export const FormContent: React.FC<FormContentProps> = ({
    data,
    formData,
    getFieldValue,
    handleInputChange,
    onSubmit
}) => {
    return (
        <Card>
            <CardHeader>
                <h2 className="text-center m-2">Dynamic Form</h2>
            </CardHeader>
            <CardBody>
                {data && data.map((section, sectionIndex) => (
                    <FormSection
                        key={sectionIndex}
                        section={section}
                        getFieldValue={getFieldValue}
                        handleInputChange={handleInputChange}
                    />
                ))}

                <SubmitButton
                    formData={formData}
                    formFields={data}
                    onSubmit={onSubmit}
                />
            </CardBody>
        </Card>
    );
};

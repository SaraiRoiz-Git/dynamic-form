import React from 'react';
import { Card, CardHeader, CardBody } from './Card';
import { FormSection } from './FormSection';
import { FormField } from '../formElements/types';

interface FormContentProps {
    data: any[];
    getFieldValue: (field: FormField) => string;
    handleInputChange: (fieldName: string, value: string) => void;
}

export const FormContent: React.FC<FormContentProps> = ({ data, getFieldValue, handleInputChange }) => {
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
            </CardBody>
        </Card>
    );
};

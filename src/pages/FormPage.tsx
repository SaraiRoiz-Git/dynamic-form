import React, { useState } from 'react';
import { FormInput, FormSelect, FormNumber, FormTextarea } from '../formElements';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormPage: React.FC = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        age: '',
        gender: '',
        message: ''
    });

    const handleInputChange = (fieldName: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: value
        }));
    };

    return (
        <div className="container mt-5">


            <FormInput
                type="input"
                label="First Name"
                rules={{}}
                value={formData.firstName}
                onChange={(value) => handleInputChange('firstName', value)}
            />

            <FormNumber
                type="input_number"
                label="Age"
                rules={{}}
                value={formData.age}
                onChange={(value) => handleInputChange('age', value)}
            />

            <FormSelect
                type="select"
                label="Gender"
                rules={{}}
                value={formData.gender}
                onChange={(value) => handleInputChange('gender', value)}
                options={[
                    { key: "Male", value: "M" },
                    { key: "Female", value: "F" }
                ]}
            />

            <FormTextarea
                type="textarea"
                label="Message"
                rules={{}}
                value={formData.message}
                onChange={(value) => handleInputChange('message', value)}
            />

          
            </div>
            );
};

            export default FormPage;
import React from 'react'
import { useFormFields } from '../api/useFormFields';

export default function FormPage() {
    const { data, loading, error } = useFormFields();
    return (
        <div>
            {loading && <div>Loading...</div>}
            {error && <div>Error: {error}</div>}
            {data && <div>{JSON.stringify(data)}</div>}
        </div>
    )
}
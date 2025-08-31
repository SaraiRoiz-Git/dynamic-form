import React from 'react';
import { Card, CardBody } from './Card';

interface ErrorStateProps {
    error: string;
    onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error, onRetry }) => {
    return (
        <Card>
            <CardBody>
                <div className="alert alert-danger">
                    <h6>Error Loading Form</h6>
                    <p>{error}</p>
                    <button className="btn btn-primary" onClick={onRetry}>
                        Retry
                    </button>
                </div>
            </CardBody>
        </Card>
    );
};

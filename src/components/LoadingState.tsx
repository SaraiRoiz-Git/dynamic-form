import React from 'react';
import { Card, CardBody } from './Card';

export const LoadingState: React.FC = () => {
    return (
        <Card>
            <CardBody>
                <div className="spinner-border text-primary margin-auto" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </CardBody>
        </Card>
    );
};

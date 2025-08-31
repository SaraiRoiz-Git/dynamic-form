import React from 'react';

interface CardComponentProps {
    children: React.ReactNode;
}

export const Card: React.FC<CardComponentProps> = ({ children }) => {
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const CardHeader: React.FC<CardComponentProps> = ({ children }) => {
    return (
        <div className="card-header bg-primary text-white">
            {children}
        </div>
    );
};

export const CardBody: React.FC<CardComponentProps> = ({ children }) => {
    return (
        <div className="card-body">
            {children}
        </div>
    );
};

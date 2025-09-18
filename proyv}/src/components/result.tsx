import React from 'react';

interface ResultProps {
    value: number | string;
}

const Result: React.FC<ResultProps> = ({ value }) => {
    return (
        <div>
            <h2>Resultado</h2>
            <p>{value}</p>
        </div>
    );
};

export default Result;

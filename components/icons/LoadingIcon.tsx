
import React from 'react';

const LoadingIcon: React.FC = () => (
    <div className="flex space-x-1">
        <div className="w-2 h-2 bg-brand-tertiary rounded-full animate-pulse-fast"></div>
        <div className="w-2 h-2 bg-brand-tertiary rounded-full animate-pulse-fast [animation-delay:0.2s]"></div>
        <div className="w-2 h-2 bg-brand-tertiary rounded-full animate-pulse-fast [animation-delay:0.4s]"></div>
    </div>
);

export default LoadingIcon;

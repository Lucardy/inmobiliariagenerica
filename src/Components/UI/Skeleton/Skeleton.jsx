import React from 'react';
import './Skeleton.css';

const Skeleton = ({ 
    variant = 'text', 
    width, 
    height, 
    className = '',
    borderRadius,
    animation = 'pulse'
}) => {
    const style = {
        width: width || (variant === 'text' ? '100%' : undefined),
        height: height || (variant === 'text' ? '1em' : undefined),
        borderRadius: borderRadius || (variant === 'circular' ? '50%' : variant === 'rectangular' ? '4px' : '4px')
    };

    return (
        <div 
            className={`skeleton skeleton-${variant} skeleton-${animation} ${className}`}
            style={style}
            aria-hidden="true"
        />
    );
};

// Componentes de skeleton predefinidos
export const SkeletonCard = ({ className = '' }) => (
    <div className={`skeleton-card ${className}`}>
        <Skeleton variant="rectangular" height="200px" />
        <div className="skeleton-card-content">
            <Skeleton variant="text" width="80%" height="20px" />
            <Skeleton variant="text" width="60%" height="16px" />
            <Skeleton variant="text" width="40%" height="16px" />
        </div>
    </div>
);

export const SkeletonBanner = ({ className = '' }) => (
    <div className={`skeleton-banner ${className}`}>
        <Skeleton variant="rectangular" height="100%" />
    </div>
);

export const SkeletonText = ({ lines = 3, className = '' }) => (
    <div className={`skeleton-text-group ${className}`}>
        {Array.from({ length: lines }).map((_, index) => (
            <Skeleton 
                key={index} 
                variant="text" 
                width={index === lines - 1 ? '60%' : '100%'} 
                height="16px"
            />
        ))}
    </div>
);

export const SkeletonAvatar = ({ size = 40, className = '' }) => (
    <Skeleton 
        variant="circular" 
        width={size} 
        height={size} 
        className={className}
    />
);

export default Skeleton;


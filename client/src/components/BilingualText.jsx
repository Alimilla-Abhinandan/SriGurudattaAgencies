import React, { useState, useEffect } from 'react';

const BilingualText = ({ en, te, className = "", interval = 3000 }) => {
    const [showEnglish, setShowEnglish] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setShowEnglish((prev) => !prev);
        }, interval);

        return () => clearInterval(timer);
    }, [interval]);

    return (
        <span className={`inline-block relative transition-all duration-500 ${className}`}>
            <span
                className={`block transition-all duration-700 transform ${showEnglish
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 -translate-y-4 absolute inset-0'
                    }`}
            >
                {en}
            </span>
            <span
                className={`block transition-all duration-700 transform ${!showEnglish
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4 absolute inset-0'
                    }`}
            >
                {te}
            </span>
        </span>
    );
};

export default BilingualText;

import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
    return (
        <a
            href="https://wa.me/919849450418" // Placeholder
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-green-500 text-white rounded-full p-4 shadow-2xl hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-pulse-slow"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={32} className="fill-current" />
            <span className="sr-only">Chat with us</span>
        </a>
    );
};

export default FloatingWhatsApp;

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Home } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isEnglish, setIsEnglish] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        const interval = setInterval(() => {
            setIsEnglish(prev => !prev);
        }, 4000);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            clearInterval(interval);
        };
    }, []);

    const navLinks = [
        { name: 'Home', te: 'హోమ్', href: '#' },
        { name: 'About', te: 'మా గురించి', href: '#about' },
        { name: 'Products', te: 'ఉత్పత్తులు', href: '#segments' },
        { name: 'Partners', te: 'భాగస్వామ్యులు', href: '#partners' },
        { name: 'Gallery', te: 'గ్యాలరీ', href: '#gallery' },
        { name: 'Contact', te: 'సంప్రదించండి', href: '#contact' },
    ];

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo Section */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl shadow-md transition-colors duration-300 ${scrolled ? 'bg-blue-600 text-white' : 'bg-white text-blue-900'}`}>
                            G
                        </div>
                        <a href="#" className={`font-extrabold text-xl md:text-2xl tracking-tighter transition-colors duration-300 ${scrolled ? 'text-slate-900' : 'text-white drop-shadow-md'}`}>
                            SRI GURUDATTA
                        </a>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-1 lg:space-x-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 relative overflow-hidden inline-flex flex-col items-center justify-center min-w-[80px] h-[36px] ${scrolled
                                        ? 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                                        : 'text-blue-100 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <span className={`absolute transition-all duration-500 transform ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                                        {link.name}
                                    </span>
                                    <span className={`absolute transition-all duration-500 transform ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} font-telugu text-xs font-semibold whitespace-nowrap`}>
                                        {link.te}
                                    </span>
                                    <span className="opacity-0">{link.name}</span>
                                </a>
                            ))}
                            <a
                                href="tel:+919440142086"
                                className={`ml-4 px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 overflow-hidden relative min-w-[120px] text-center inline-flex items-center justify-center ${scrolled
                                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                                    : 'bg-white text-blue-900 hover:bg-blue-50'
                                    }`}
                            >
                                <span className={`absolute transition-all duration-500 ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>Call Now</span>
                                <span className={`absolute transition-all duration-500 ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} font-telugu`}>కాల్ చేయండి</span>
                                <span className="opacity-0">Call Now</span>
                            </a>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            className={`inline-flex items-center justify-center p-2 rounded-lg focus:outline-none transition-colors ${scrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
                                }`}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-xl border-t border-slate-100 transition-all duration-300 ease-in-out origin-top overflow-hidden ${isOpen ? 'max-h-screen opacity-100 scale-y-100' : 'max-h-0 opacity-0 scale-y-0'}`}>
                <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="w-full text-center text-slate-700 hover:bg-blue-50 hover:text-blue-700 block px-4 py-3 rounded-xl text-lg font-bold transition-colors relative overflow-hidden"
                        >
                            <span className={`block transition-all duration-500 absolute w-full left-0 ${isEnglish ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`}>
                                {link.name}
                            </span>
                            <span className={`block transition-all duration-500 absolute w-full left-0 ${!isEnglish ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'} font-telugu`}>
                                {link.te}
                            </span>
                            <span className="opacity-0">{link.name}</span>
                        </a>
                    ))}
                    <a
                        href="tel:+919440142086"
                        className="block w-full text-center mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-shadow relative overflow-hidden"
                    >
                        <span className={`block transition-all duration-500 absolute w-full left-0 ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>Call Now</span>
                        <span className={`block transition-all duration-500 absolute w-full left-0 ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} font-telugu`}>కాల్ చేయండి</span>
                        <span className="opacity-0">Call Now</span>
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

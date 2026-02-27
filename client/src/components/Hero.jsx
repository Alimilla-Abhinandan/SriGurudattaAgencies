import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, ArrowDown } from 'lucide-react';

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);
    const [headerText, setHeaderText] = useState("Building Dreams");
    const [subText, setSubText] = useState("One Click at a Time");
    const [isEnglish, setIsEnglish] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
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

    const scrollToAbout = () => {
        const element = document.getElementById('about');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative w-full h-[95vh] min-h-[600px] flex flex-col justify-center items-center text-center overflow-hidden">
            {/* Background Image with Parallax Effect */}
            <div
                className="absolute inset-0 w-full h-full z-0"
                style={{ transform: `translateY(${scrollY * 0.5}px)` }}
            >
                <img
                    src="https://images.unsplash.com/photo-1620626012053-93f53b547841?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                    alt="Modern Home Interior"
                    className="w-full h-full object-cover scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/90 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 flex flex-col items-center">
                <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 drop-shadow-2xl text-white animate-fade-in-up h-[120px] md:h-[180px] flex flex-col justify-center transition-all duration-700">
                    <span className={`block transition-opacity duration-700 ${isEnglish ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                        Building Dreams,<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                            One Step at a Time
                        </span>
                    </span>
                    <span className={`block transition-opacity duration-700 ${!isEnglish ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'} font-telugu text-3xl md:text-6xl`}>
                        మీ కలల ఇంటి నిర్మాణంలో,<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-orange-200">
                            మా నాణ్యమైన ఉత్పత్తులతో
                        </span>
                    </span>
                </h1>

                <div className="w-24 h-1.5 bg-blue-500 rounded-full mb-8 shadow-lg shadow-blue-500/50 animate-fade-in-up"
                    style={{ animationDelay: '0.2s' }}></div>

                <div className="h-[100px] md:h-[80px] flex items-center justify-center mb-10 w-full">
                    <p className={`text-xl md:text-2xl text-slate-100 font-light tracking-wide max-w-3xl leading-relaxed drop-shadow-lg transition-opacity duration-1000 absolute ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        Sri Gurudatta Agencies is your premier destination for top-tier sanitaryware, tiles, pipes, and construction essentials in Korutla.
                    </p>
                    <p className={`text-lg md:text-2xl text-slate-100 font-medium tracking-wide max-w-3xl leading-relaxed drop-shadow-lg transition-opacity duration-1000 absolute ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} font-telugu`}>
                        కోరుట్లలో అత్యుత్తమ శానిటరీవేర్, టైల్స్, పైపులు మరియు నిర్మాణ సామాగ్రికి శ్రీ గురుదత్త ఏజెన్సీస్ మీ నమ్మకమైన గమ్యస్థానం.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-5 w-full justify-center animate-fade-in-up"
                    style={{ animationDelay: '0.6s' }}>
                    <a
                        href="tel:+919440142086"
                        className="group relative overflow-hidden flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-1 hover:scale-105 min-w-[200px]"
                    >
                        <Phone size={22} className="group-hover:animate-pulse flex-shrink-0" />
                        <div className="relative flex items-center justify-center min-w-[100px]">
                            <span className={`absolute whitespace-nowrap transition-all duration-500 ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>Call Now</span>
                            <span className={`absolute whitespace-nowrap transition-all duration-500 ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} font-telugu`}>కాల్ చేయండి</span>
                            <span className="opacity-0 whitespace-nowrap">Call Now</span>
                        </div>
                    </a>

                    <a
                        href="https://wa.me/919849450418"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden flex items-center justify-center gap-3 bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-all shadow-xl hover:shadow-green-500/30 transform hover:-translate-y-1 hover:scale-105 min-w-[200px]"
                    >
                        <MessageCircle size={22} className="group-hover:animate-bounce flex-shrink-0" />
                        <div className="relative flex items-center justify-center min-w-[100px]">
                            <span className={`absolute whitespace-nowrap transition-all duration-500 ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>WhatsApp</span>
                            <span className={`absolute whitespace-nowrap transition-all duration-500 ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} font-telugu`}>వాట్సాప్</span>
                            <span className="opacity-0 whitespace-nowrap">WhatsApp</span>
                        </div>
                    </a>

                    <button
                        onClick={scrollToAbout}
                        className="group relative overflow-hidden flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all shadow-xl transform hover:-translate-y-1 hover:scale-105 min-w-[220px]"
                    >
                        <div className="relative flex items-center justify-center min-w-[120px]">
                            <span className={`absolute whitespace-nowrap transition-all duration-500 ${isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>Our Products</span>
                            <span className={`absolute whitespace-nowrap transition-all duration-500 ${!isEnglish ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} font-telugu`}>మా ఉత్పత్తులు</span>
                            <span className="opacity-0 whitespace-nowrap">Our Products</span>
                        </div>
                        <ArrowDown size={22} className="group-hover:translate-y-1 transition-transform ml-2 flex-shrink-0" />
                    </button>
                </div>
            </div>

            <div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer transition-opacity duration-300 hover:opacity-100 opacity-70 animate-bounce"
                onClick={scrollToAbout}
            >
                <div className="p-3 border-2 border-white/20 rounded-full bg-black/20 backdrop-blur-sm hover:border-white/50 hover:bg-black/30 transition-all">
                    <ArrowDown className="w-6 h-6 text-white" />
                </div>
            </div>
        </section>
    );
};

export default Hero;

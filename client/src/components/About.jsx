import React, { useRef, useState, useEffect } from 'react';
import { Award, ShieldCheck, MapPin, CheckCircle, Store, Box } from 'lucide-react';
import about_image from '../assets/about_image.png'

const About = () => {
    const imageRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.1 });

        if (imageRef.current) observer.observe(imageRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Image Section */}
                    <div
                        ref={imageRef}
                        className={`w-full lg:w-1/2 relative transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl group border-4 border-slate-50">
                            <img
                                src={about_image}
                                alt="Shop Interior"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="absolute bottom-6 left-6 text-white text-left opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                <p className="font-bold text-lg flex items-center gap-2">
                                    <Store className="w-5 h-5" /> Visit Our Place
                                </p>
                                <p className="text-sm text-slate-200">Main Road, Korutla</p>
                            </div>
                        </div>

                        {/* Floating stat card */}
                        <div className="absolute -bottom-6 right-4 md:-bottom-8 md:-right-8 bg-white p-4 md:p-6 rounded-2xl shadow-xl border border-slate-100 animate-bounce-slow">
                            <div className="flex items-center gap-4">
                                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                    <Award size={32} />
                                </div>
                                <div>
                                    <p className="text-3xl font-extrabold text-slate-800">45+</p>
                                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Years of Trust</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className={`w-full lg:w-1/2 space-y-8 transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                        <div>
                            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <span className="w-8 h-1 bg-blue-600 rounded-full"></span> About Us
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                                Your Trusted Partner for <span className="text-blue-600">Quality Construction</span>.
                            </h3>
                        </div>

                        <p className="text-lg text-slate-600 leading-relaxed font-light">
                            We take pride in being the go-to destination for homeowners and contractors in Korutla and Jagtial District.
                            Our commitment is simple: providing authentic products from world-class brands at honest prices.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                            <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="mt-1 bg-green-100 p-2 rounded-lg text-green-600 shadow-sm">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg">100% Genuine</h4>
                                    <p className="text-sm text-slate-500 mt-1">Authorized dealer for all major brands.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="mt-1 bg-indigo-100 p-2 rounded-lg text-indigo-600 shadow-sm">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg">Local Expert</h4>
                                    <p className="text-sm text-slate-500 mt-1">Deep understanding of local construction needs.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="mt-1 bg-orange-100 p-2 rounded-lg text-orange-600 shadow-sm">
                                    <Box size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg">Wide Stock</h4>
                                    <p className="text-sm text-slate-500 mt-1">Everything from pipes to premium tiles.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="mt-1 bg-rose-100 p-2 rounded-lg text-rose-600 shadow-sm">
                                    <CheckCircle size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg">Best Support</h4>
                                    <p className="text-sm text-slate-500 mt-1">Guidance on selecting the right materials.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

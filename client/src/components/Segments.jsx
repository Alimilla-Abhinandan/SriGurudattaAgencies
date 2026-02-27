import React, { useState } from 'react';
import { segments } from '../data/segments';
import { Layers, CheckCircle, ArrowRight } from 'lucide-react';

const Segments = () => {
    // Add simple entrance animation via keyframes in index.css or use state for staggered load if needed
    // For now, simpler is better for performance

    return (
        <section id="segments" className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
                        Our Collection
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Comprehensive Product Range
                    </h3>
                    <p className="max-w-2xl mx-auto text-lg text-slate-600 font-light">
                        Explore our extensive catalog covering every aspect of construction and home utility.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {segments.map((segment) => (
                        <div
                            key={segment.id}
                            className="group h-96 w-full [perspective:1000px] cursor-pointer"
                        >
                            <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-lg hover:shadow-2xl rounded-3xl">

                                {/* Front of Card */}
                                <div className="absolute inset-0 h-full w-full rounded-3xl overflow-hidden [backface-visibility:hidden]">
                                    <img
                                        src={segment.image}
                                        alt={segment.name}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>

                                    <div className="absolute bottom-6 left-6 right-6">
                                        <h3 className="text-2xl font-bold text-white tracking-wide drop-shadow-md">
                                            {segment.name}
                                        </h3>
                                    </div>
                                </div>

                                {/* Back of Card */}
                                <div className="absolute inset-0 h-full w-full rounded-3xl bg-white p-6 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col overflow-hidden border border-slate-100">
                                    <h4 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                                        {segment.name}
                                    </h4>
                                    <div className="flex-grow overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                                        {segment.products.map((product, idx) => (
                                            <div key={idx} className="flex items-start gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors">
                                                <CheckCircle size={16} className="mt-0.5 text-blue-500 flex-shrink-0" />
                                                <span className="leading-snug">{product}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Segments;

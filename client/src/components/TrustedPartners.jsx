import React from 'react';

import { segments } from '../data/segments';

const TrustedPartners = () => {
    // Extract unique brands from all segments
    const allBrands = segments.flatMap(segment => segment.brands || []);
    const uniqueBrands = [...new Set(allBrands)];

    // Clean up brand names (remove parenthetical details for cleaner display)
    const cleanBrands = uniqueBrands.map(brand => {
        return brand.split('(')[0].trim();
    }).filter((value, index, self) => self.indexOf(value) === index); // Unique again after cleaning

    // Duplicate brands to create seamless infinite scroll
    const scrollingBrands = [...cleanBrands, ...cleanBrands];

    return (
        <section id="partners" className="py-16 bg-white border-t border-slate-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
                        Our Network
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Trusted Partners & Brands
                    </h3>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                        We collaborate with industry-leading manufacturers to bring you only the highest quality construction materials.
                    </p>
                </div>
            </div>

            <div className="relative w-full group overflow-hidden">
                {/* Gradient Masks for smooth fade out at edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                {/* Sliding Track */}
                <div className="flex w-max animate-scroll hover:[animation-play-state:paused] gap-12 items-center">
                    {scrollingBrands.map((brand, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 flex items-center justify-center min-w-[200px] h-32 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:bg-white transition-all duration-300 cursor-pointer group/item"
                        >
                            {/* Placeholder for Logo - Replace with <img /> tag when logos are available */}
                            <span className="text-xl font-bold text-slate-400 group-hover/item:text-blue-600 transition-colors uppercase tracking-widest text-center px-4">
                                {brand}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-12 text-center">
                <p className="text-slate-400 text-xs italic">
                    Hover over the gallery to pause
                </p>
            </div>
        </section>
    );
};

export default TrustedPartners;

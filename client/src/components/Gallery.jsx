import React from 'react';
import { Camera, ZoomIn } from 'lucide-react';
import bathroom from '../assets/premium_bathroom.jpg';
import kajaria from '../assets/kajaria.png';
import piping from '../assets/piping_inventory.png';
import k from '../assets/k_interior.jpg';
import sanitary from '../assets/sanitary_ware.jpg';


const Gallery = () => {
    const images = [
        { src: bathroom, alt: "Premium Bathroom Setup", span: "row-span-2" },
        { src: kajaria, alt: "Modern Living Room Tiles" },
        { src: piping, alt: "Piping Inventory" },
        { src: k, alt: "Kitchen Interiors" },
        { src: sanitary, alt: "Sanitaryware Collection" },
    ];

    return (
        <section id="gallery" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2 flex justify-center items-center gap-2">
                        <Camera size={20} /> Our Work & Stock
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Gallery
                    </h3>
                    <p className="max-w-xl mx-auto text-lg text-slate-600 font-light">
                        A visual tour of our extensive product range and showroom displays.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className={`relative group overflow-hidden rounded-3xl shadow-lg cursor-zoom-in ${index === 0 ? 'lg:row-span-2 lg:col-span-1 h-full' : ''}`}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                loading="lazy"
                            />

                            {/* Overlay on Hover */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                                <ZoomIn className="text-white w-10 h-10 mb-2 opacity-0 group-hover:translate-y-0 translate-y-4 transition-all duration-500 delay-100 group-hover:opacity-100" />
                                <p className="text-white font-medium tracking-wide text-lg opacity-0 group-hover:translate-y-0 translate-y-4 transition-all duration-500 delay-200 group-hover:opacity-100">
                                    {img.alt}
                                </p>
                            </div>

                            {/* Gradient Bottom for Text readability when not hovering */}
                            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;

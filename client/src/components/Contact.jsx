import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white sm:text-4xl">Get In Touch</h2>
                    <p className="mt-4 text-xl text-blue-200 max-w-2xl mx-auto">
                        Visit our shop or contact us for inquiries and bulk orders.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700">
                            <h3 className="text-2xl font-semibold mb-6 text-blue-400">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <MapPin className="w-6 h-6 text-rose-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-lg">Our Location</h4>
                                        <p className="text-slate-300">
                                            Sri Gurudatta Agencies,<br />
                                            Main Road, Beside Gayatri Bank<br />
                                            Korutla - 505326,<br />
                                            Jagtial District, Telangana.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Phone className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-lg">Phone Support</h4>
                                        <div className="flex flex-col gap-1 text-slate-300">
                                            <a href="tel:+919440142086" className="hover:text-white transition-colors block">
                                                +91 94401 42086
                                            </a>
                                            <a href="tel:+919849450418" className="hover:text-white transition-colors block">
                                                +91 98494 50418
                                            </a>
                                            <a href="tel:+919440142096" className="hover:text-white transition-colors block">
                                                +91 94401 42096
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <MessageCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-lg">WhatsApp</h4>
                                        <a href="https://wa.me/919849450418" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white transition-colors">
                                            Chat with us
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <Clock className="w-6 h-6 text-orange-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-lg">Business Hours</h4>
                                        <p className="text-slate-300">Mon - Sat: 9:00 AM - 8:00 PM</p>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="relative h-96 bg-slate-800 rounded-2xl overflow-hidden shadow-xl border border-slate-700">
                        {/* Placeholder Map - Replace src with actual Google Maps Embed link */}
                        <iframe
                            src="https://maps.google.com/maps?q=Sri%20Gurudatta%20Agencies%2C%20Main%20Road%2C%20Beside%20Gayatri%20Bank%2C%20Korutla%2C%20Telangana%20505326&t=&z=17&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Shop Location"
                            className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                        <div className="absolute bottom-4 right-4 bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                            <a href="https://maps.google.com" target="_blank" rel="noreferrer">
                                Open in Google Maps
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center border-t border-slate-800 pt-8">
                    <p className="text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} Sri Gurudatta Agencies. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;

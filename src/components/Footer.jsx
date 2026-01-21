import React from 'react';
import { Icon } from '@iconify/react';

export default function Footer() {
    return (
        <footer id="contact" className="bg-woodland-dark pt-24 pb-12 border-t border-woodland-black/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <Icon icon="solar:city-bold-duotone" className="text-4xl text-woodland-gold" />
                            <span className="text-2xl font-heading font-bold text-woodland-black">
                                WOODLAND <span className="font-light text-woodland-gold">REG</span>
                            </span>
                        </div>
                        <p className="text-woodland-light/60 max-w-sm">
                            Specializing in lifestyle hotels and dynamic hospitality solutions.
                            Creating memorable stays and profitable partnerships.
                        </p>
                        <div className="flex gap-4">
                            {['solar:facebook-linear', 'solar:instagram-linear', 'solar:linkedin-linear'].map(icon => (
                                <a key={icon} href="#" className="w-10 h-10 rounded-full border border-woodland-black/10 flex items-center justify-center text-woodland-black/70 hover:bg-woodland-gold hover:border-woodland-gold hover:text-white transition-all">
                                    <Icon icon={icon} className="text-xl" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-woodland-black font-bold mb-6 flex items-center gap-2">
                            <Icon icon="solar:phone-calling-linear" className="text-woodland-gold" />
                            Contact Us
                        </h4>
                        <div className="space-y-4 text-woodland-light/70">
                            <p className="flex items-start gap-3">
                                <Icon icon="solar:map-point-linear" className="mt-1 shrink-0 text-woodland-gold" />
                                <span>525 Seventh Avenue, Suite 1810<br />New York, NY, 10018</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <Icon icon="solar:letter-linear" className="shrink-0 text-woodland-gold" />
                                <a href="mailto:kg@woodlandreg.com" className="hover:text-white transition-colors">kg@woodlandreg.com</a>
                            </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-woodland-black font-bold mb-6">Explore</h4>
                        <ul className="space-y-2 text-woodland-light/70">
                            {['Home', 'Our Story', 'Portfolio', 'Contact'].map(item => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="hover:text-woodland-gold transition-colors flex items-center gap-2 group">
                                        <Icon icon="solar:arrow-right-linear" className="text-xs opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-woodland-black/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-woodland-light/40">
                    <p>© {new Date().getFullYear()} Woodland Real Estate Group. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-woodland-black">Privacy Policy</a>
                        <a href="#" className="hover:text-woodland-black">Terms of Service</a>
                    </div>
                </div>
            </div>

            {/* Decorative Sonar Footer */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-woodland-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
        </footer>
    );
}

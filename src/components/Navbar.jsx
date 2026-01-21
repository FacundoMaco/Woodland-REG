import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '../lib/utils';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={cn(
            "fixed top-0 md:top-4 left-0 right-0 z-50 transition-all duration-300 mx-auto max-w-7xl md:px-6 md:rounded-2xl",
            scrolled ? "glass bg-white/80 py-3 shadow-lg border-woodland-gold/20" : "bg-black/20 backdrop-blur-sm py-4 border-transparent"
        )}>
            <div className="px-6 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <div className="relative">
                        <Icon icon="solar:city-linear" className="text-3xl text-woodland-gold group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-woodland-gold/20 blur-lg rounded-full animate-pulse opacity-50" />
                    </div>
                    <span className={cn(
                        "text-xl font-heading font-bold tracking-wide transition-colors",
                        scrolled ? "text-woodland-black" : "text-white"
                    )}>
                        WOODLAND <span className="text-woodland-gold font-light">REG</span>
                    </span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {['Home', 'Story', 'Portfolio', 'Contact'].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className={cn(
                                "text-sm font-medium transition-colors relative group",
                                scrolled ? "text-woodland-black/80 hover:text-woodland-gold" : "text-white/90 hover:text-woodland-gold",
                                "uppercase tracking-wider"
                            )}
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-woodland-gold transition-all duration-300 group-hover:w-full" />
                        </button>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={cn("md:hidden p-2 rounded-lg transition-colors", scrolled ? "text-woodland-black hover:bg-black/5" : "text-white hover:bg-white/10")}
                    onClick={() => setScrolled(!scrolled)} // HACK: reusing scrolled state to force re-render if needed, but better to use a new state.
                >
                    {/* Actually, let's just make the menu visible with a new state variable. */}
                </button>
                <MobileMenu scrolled={scrolled} scrollToSection={scrollToSection} />
            </div>
        </nav>
    );
}

function MobileMenu({ scrolled, scrollToSection }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="md:hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn("p-2", scrolled ? "text-woodland-black" : "text-white")}
            >
                <Icon icon={isOpen ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"} className="text-2xl" />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 bg-white border-t border-woodland-black/5 shadow-xl p-6 flex flex-col gap-4 animate-slide-up">
                    {['Home', 'Story', 'Portfolio', 'Contact'].map((item) => (
                        <button
                            key={item}
                            onClick={() => {
                                scrollToSection(item.toLowerCase());
                                setIsOpen(false);
                            }}
                            className="text-lg font-medium text-woodland-black hover:text-woodland-gold text-left py-2 border-b border-gray-100"
                        >
                            {item.toUpperCase()}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

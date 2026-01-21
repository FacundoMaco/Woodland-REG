import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop"
                    alt="Luxury Hotel Lobby"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-woodland-dark via-transparent to-black/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-woodland-gold/50" />
                        <span className="text-woodland-gold tracking-[0.2em] font-medium text-sm md:text-base">EST. 2010</span>
                        <div className="h-[1px] w-12 bg-woodland-gold/50" />
                    </div>

                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-heading font-light mb-6 leading-tight text-white drop-shadow-lg">
                        Woodland <br />
                        <span className="font-bold text-woodland-gold">Real Estate</span>
                    </h1>

                    <p className="text-lg md:text-2xl text-white font-light mb-10 tracking-wide max-w-2xl mx-auto drop-shadow-md">
                        Achieving Success through Dynamic Solutions
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <button
                            onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 bg-woodland-gold text-woodland-navy font-bold rounded-full hover:bg-white hover:text-woodland-navy transition-all duration-300 flex items-center gap-2 group shadow-lg shadow-woodland-gold/20"
                        >
                            View Portfolio
                            <Icon icon="solar:arrow-right-linear" className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => document.getElementById('story').scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                        >
                            Our Story
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs tracking-widest text-white/50">SCROLL</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-woodland-gold to-transparent" />
            </motion.div>

            {/* Decorative Sonar Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full animate-[spin_60s_linear_infinite] opacity-20 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full animate-[spin_50s_linear_infinite_reverse] opacity-10 pointer-events-none" />
        </section>
    );
}

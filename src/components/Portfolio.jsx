import React from 'react';
import { properties } from '../data';
import PropertyCard from './PropertyCard';
import { Icon } from '@iconify/react';

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 bg-woodland-navy relative">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-woodland-gold/10 border border-woodland-gold/20 mb-6">
                        <Icon icon="solar:buildings-2-linear" className="text-woodland-gold" />
                        <span className="text-xs font-bold tracking-widest text-woodland-gold">OUR PROPERTIES</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading font-light">
                        Curated <span className="text-woodland-gold font-bold">Destinations</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property, index) => (
                        <PropertyCard key={index} property={property} index={index} />
                    ))}
                </div>

            </div>

            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-woodland-gold/20 to-transparent" />
        </section>
    );
}

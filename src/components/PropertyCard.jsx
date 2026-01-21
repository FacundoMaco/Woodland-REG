import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';

export default function PropertyCard({ property, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden glass-card hover:bg-white/90 transition-colors duration-300"
        >
            {/* Image Container */}
            <div className="aspect-[4/3] overflow-hidden relative">
                <img
                    src={property.ImageURL}
                    alt={property.Name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-woodland-dark/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Sonar Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <div className="relative w-2 h-2">
                        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping" />
                        <div className="relative w-2 h-2 bg-green-500 rounded-full" />
                    </div>
                    <span className="text-xs font-medium text-white/90">Open</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 relative">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-heading font-bold text-woodland-black group-hover:text-woodland-gold transition-colors line-clamp-2">
                        {property.Name}
                    </h3>
                    <div className="bg-woodland-black/5 p-2 rounded-lg">
                        <Icon icon={property.Brand || 'solar:buildings-linear'} className="text-2xl text-woodland-gold" />
                    </div>
                </div>

                <p className="text-woodland-black/70 text-sm leading-relaxed line-clamp-3 mb-6">
                    {property.Description}
                </p>

                <button className="flex items-center gap-2 text-sm font-bold text-woodland-gold hover:tracking-wide transition-all group/btn">
                    EXPLORE PROPERTY
                    <Icon icon="solar:arrow-right-linear" className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
}

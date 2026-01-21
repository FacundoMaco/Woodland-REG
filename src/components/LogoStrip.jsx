import React from 'react';
import { Icon } from '@iconify/react';
import { partners } from '../data';

export default function LogoStrip() {
    return (
        <div className="bg-woodland-navy border-y border-woodland-black/5 py-12 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-woodland-navy via-transparent to-woodland-navy z-10" />

            <div className="flex gap-20 items-center justify-center animate-[scroll_30s_linear_infinite] w-max px-20">
                {[...partners, ...partners, ...partners].map((partner, i) => (
                    <div key={i} className="flex items-center gap-2 group opacity-40 hover:opacity-100 transition-opacity duration-300">
                        <Icon icon={partner.icon} className="text-4xl filter grayscale group-hover:grayscale-0 transition-all" width="96" height="36" />

                    </div>
                ))}
            </div>
            <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
        </div>
    );
}

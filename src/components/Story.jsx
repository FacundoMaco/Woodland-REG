import React from 'react';
import { motion } from 'framer-motion';
import { story, team } from '../data';
import { Icon } from '@iconify/react';

export default function Story() {
    return (
        <section id="story" className="py-24 md:py-32 relative overflow-hidden bg-woodland-dark">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden glass-card">
                        <img
                            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2849&auto=format&fit=crop"
                            alt="Hotel Interior"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 border-2 border-woodland-gold/30 rounded-full" />
                    <div className="absolute -top-10 -left-10 w-20 h-20 bg-woodland-gold/10 rounded-full blur-xl" />
                </motion.div>

                {/* Text Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-3 mb-4">
                        <Icon icon="solar:star-fall-linear" className="text-woodland-gold text-2xl" />
                        <span className="text-woodland-gold font-medium tracking-wider">ABOUT US</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-heading font-light mb-8">
                        Refefining <span className="text-woodland-gold font-semibold">Hospitality</span> Management
                    </h2>

                    <div className="space-y-6 text-woodland-light/70 text-lg leading-relaxed">
                        {story.paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>

                    <div className="mt-10 flex gap-8">
                        <div>
                            <h3 className="text-3xl font-bold text-woodland-black mb-1">10+</h3>
                            <p className="text-sm text-woodland-muted">Years Experience</p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-woodland-black mb-1">$500M+</h3>
                            <p className="text-sm text-woodland-muted">Assets Managed</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Team Section */}
            <div className="max-w-7xl mx-auto px-6 mt-32">
                <div className="text-center mb-16">
                    <h3 className="text-2xl font-heading font-light text-woodland-black mb-2">The Woodland Team</h3>
                    <div className="h-[1px] w-24 bg-woodland-gold mx-auto" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {team.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center group"
                        >
                            <div className="relative mb-4 mx-auto w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-woodland-gold/50 transition-colors">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                                />
                            </div>
                            <h4 className="text-woodland-black font-heading font-medium text-lg">{member.name}</h4>
                            <p className="text-woodland-muted text-xs uppercase tracking-wider mt-1">{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

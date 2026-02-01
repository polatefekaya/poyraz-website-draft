"use client";

import { useContentStore } from "@/store/content";
import { motion } from "framer-motion";

export function Bio() {
    const { bio } = useContentStore();

    return (
        <section className="py-12 md:py-24 bg-black text-white relative">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <h2 className="text-primary font-mono uppercase tracking-widest mb-4">About the Player</h2>
                    <h3 className="text-4xl md:text-6xl font-heading font-black uppercase mb-8 leading-none">
                        {bio.headline}
                    </h3>
                    <p className="text-xl text-zinc-300 leading-relaxed font-sans mb-8">
                        {bio.story}
                    </p>

                    <div className="grid grid-cols-2 gap-8 border-t border-zinc-800 pt-8">
                        <div>
                            <div className="text-zinc-500 uppercase text-sm font-bold tracking-wider mb-1">Age</div>
                            <div className="text-3xl font-heading font-bold">{bio.age}</div>
                        </div>
                        <div>
                            <div className="text-zinc-500 uppercase text-sm font-bold tracking-wider mb-1">Height</div>
                            <div className="text-3xl font-heading font-bold">{bio.height}</div>
                        </div>
                        <div>
                            <div className="text-zinc-500 uppercase text-sm font-bold tracking-wider mb-1">Position</div>
                            <div className="text-3xl font-heading font-bold">{bio.position}</div>
                        </div>
                        <div>
                            <div className="text-zinc-500 uppercase text-sm font-bold tracking-wider mb-1">Current Club</div>
                            <div className="text-3xl font-heading font-bold">{bio.club}</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex-1 relative aspect-[3/4] md:aspect-square w-full"
                >
                    {/* Abstract visual or image placeholder */}
                    <div className="absolute inset-0 bg-zinc-800 rounded-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
                        <img
                            src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=2568&auto=format&fit=crop"
                            alt="Poyraz Portrait"
                            className="w-full h-full object-cover opacity-80"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

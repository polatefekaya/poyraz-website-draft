"use client";

import { useContentStore } from "@/store/content";
import { motion, useInView, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (inView && ref.current) {
            const controls = animate(0, value, {
                duration: 2,
                ease: "easeOut",
                onUpdate(value) {
                    if (ref.current) {
                        ref.current.textContent = Math.round(value).toString();
                    }
                }
            });
            return () => controls.stop();
        }
    }, [inView, value]);

    return (
        <span>
            <span ref={ref}>0</span>
            {suffix}
        </span>
    );
}

export function Stats() {
    const { stats } = useContentStore();

    return (
        <section className="py-24 bg-black text-white relative">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 border-l-4 border-primary pl-6"
                >
                    <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter">
                        Performance Data
                    </h2>
                    <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest mt-2">
                        Live Tracking 2024/25
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-zinc-800">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="group relative p-8 md:p-12 border-r border-b border-zinc-800 bg-black hover:bg-zinc-900/30 transition-colors flex flex-col items-center justify-center text-center"
                        >
                            {/* Corner Accent */}
                            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/0 group-hover:border-primary/100 transition-colors duration-500" />

                            <div className="text-5xl md:text-7xl font-heading font-black text-white mb-2 tracking-tighter group-hover:text-primary transition-colors duration-300">
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-zinc-500 font-mono uppercase tracking-[0.2em] text-xs font-bold group-hover:text-white transition-colors">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

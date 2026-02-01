"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function Motivation() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

    return (
        <section ref={ref} className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center bg-black">
            {/* Parallax Background */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=2568&auto=format&fit=crop"
                    fill
                    alt="Motivation Background"
                    className="object-cover opacity-40 grayscale"
                />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-10" />

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
                <motion.div style={{ opacity }}>
                    <h2 className="text-5xl md:text-8xl font-heading font-black uppercase text-white tracking-tighter leading-none mb-8">
                        Obsessed with <br />
                        <span className="text-transparent stroke-white stroke-2">Greatness</span>
                    </h2>
                    <p className="text-xl md:text-2xl font-light text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                        "Talent is just the starting point. It's the hours in the dark that put you in the spotlight."
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

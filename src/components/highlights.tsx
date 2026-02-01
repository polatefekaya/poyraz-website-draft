"use client";

import { motion } from "framer-motion";
import { useContentStore } from "@/store/content";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

export function Highlights() {
    useContentStore();
    // Filter only for potentially video items (simulating for now as we don't have video type separate really)
    // Or just mock some video data here
    const highlights = [
        { id: 'h1', type: 'video', thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2546&auto=format&fit=crop', title: "Season 23/24 Highlights" },
        { id: 'h2', type: 'video', thumbnail: 'https://images.unsplash.com/photo-1518605348399-f20387b33a02?q=80&w=2356&auto=format&fit=crop', title: "Top 10 Goals" },
        { id: 'h3', type: 'video', thumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2370&auto=format&fit=crop', title: "Skills & Assists" },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % highlights.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + highlights.length) % highlights.length);
    };

    return (
        <section className="py-24 bg-black border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-end justify-between mb-12">
                    <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter text-white">
                        Highlights
                    </h2>
                    <div className="flex gap-2">
                        <button onClick={prev} className="p-4 border border-zinc-800 hover:bg-white hover:text-black transition-colors">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button onClick={next} className="p-4 border border-zinc-800 hover:bg-white hover:text-black transition-colors">
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                <div className="relative aspect-video w-full overflow-hidden border border-zinc-800 bg-zinc-900 group">
                    {/* Slider Track */}
                    <motion.div
                        animate={{ x: `-${currentIndex * 100}%` }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="flex h-full"
                    >
                        {highlights.map((item) => (
                            <div key={item.id} className="min-w-full h-full relative flex items-center justify-center">
                                <img src={item.thumbnail} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="relative z-10 w-20 h-20 bg-primary rounded-full flex items-center justify-center text-black"
                                >
                                    <Play className="w-8 h-8 fill-current translate-x-1" />
                                </motion.button>
                                <div className="absolute bottom-8 left-8 z-10">
                                    <h3 className="text-3xl font-heading font-black uppercase text-white">{item.title}</h3>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

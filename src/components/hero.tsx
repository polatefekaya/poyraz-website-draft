"use client";

import { motion } from "framer-motion";
import { ArrowDown, Trophy, MapPin, Calendar, Target } from "lucide-react";
import Image from "next/image";

const HERO_HORIZONTAL_IMAGE_URL = "/images/poyraz_hero.jpg";
const HERO_VERTICAL_IMAGE_URL = "/images/poyraz_hero_vertical.jpg";

export function Hero() {
    return (
        <section className="relative h-screen min-h-[800px] w-full overflow-hidden bg-black flex items-center justify-center border-b border-zinc-900">
            {/* Background Image */}
            {/* Background Image - Desktop (Horizontal) */}
            <div className="absolute inset-0 select-none hidden md:block">
                <Image
                    src={HERO_HORIZONTAL_IMAGE_URL}
                    fill
                    priority
                    alt="Hero Background Desktop"
                    className="object-cover object-[25%_center] opacity-40 grayscale"
                />
            </div>

            {/* Background Image - Mobile (Vertical) */}
            <div className="absolute inset-0 select-none block md:hidden">
                <Image
                    src={HERO_VERTICAL_IMAGE_URL}
                    fill
                    priority
                    alt="Hero Background Mobile"
                    className="object-cover object-center opacity-40 grayscale"
                />
            </div>

            {/* Cinematic Gradient Overlay - Stronger on Right for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-black via-black/40 to-transparent opacity-90" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center md:items-end text-center md:text-right px-4 max-w-7xl mx-auto w-full pb-32 md:pb-0 h-full justify-end md:justify-center">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center md:items-end w-full md:w-auto"
                >
                    <span className="inline-block px-4 py-1.5 border border-primary/50 text-primary font-mono text-[10px] md:text-sm uppercase tracking-[0.2em] mb-4 md:mb-6 bg-black/50 backdrop-blur-sm">
                        Pro Contract Ready
                    </span>

                    <h1 className="font-heading font-black text-5xl md:text-8xl lg:text-[9rem] leading-[0.9] tracking-widest text-white mb-6 uppercase flex flex-col gap-1 md:gap-0">
                        <span className="text-white drop-shadow-2xl">POYRAZ</span>
                        <span className="text-white stroke-white stroke-[1px] md:stroke-2">EFE KAYA</span>
                    </h1>

                    <p className="max-w-md text-zinc-300 text-sm md:text-lg font-light leading-relaxed mb-8 md:mb-12 drop-shadow-lg">
                        An explosive striker with technical precision and an unyielding will to win.
                        Defining the next generation of football excellence.
                    </p>

                    {/* Hook Stats Row - Right Aligned */}
                    <div className="flex flex-col md:flex-row gap-4 md:gap-12 mt-8 md:mt-12 border-t border-white/20 pt-6 md:pt-8 w-full md:w-auto bg-black/30 md:bg-transparent backdrop-blur-xs md:backdrop-blur-none rounded-lg p-4 md:p-0">
                        <div className="flex flex-row md:flex-8 w-full gap-4 md:gap-12">
                            <div className="flex flex-col items-center md:items-end gap-1 md:border-r md:border-white/10 md:pr-12 w-full">
                                <Trophy className="w-4 h-4 md:w-5 md:h-5 text-primary mb-1" />
                                <span className="text-zinc-400 text-[10px] md:text-xs font-mono uppercase tracking-widest">Team</span>
                                <span className="text-white font-heading font-bold text-base md:whitespace-nowrap md:text-xl uppercase whitespace-wrap"> Bayrampasa Teknik Spor U17</span>
                            </div>
                            <div className="flex flex-col items-center md:items-end gap-1 md:border-r md:border-white/10 md:pr-12 w-full">
                                <Target className="w-4 h-4 md:w-5 md:h-5 text-primary mb-1" />
                                <span className="text-zinc-400 text-[10px] md:text-xs font-mono uppercase tracking-widest">Position</span>
                                <span className="text-white font-heading font-bold text-base md:whitespace-nowrap md:text-xl uppercase whitespace-wrap">Forvet / Kanat</span>
                            </div>
                        </div>
                        <div className="flex flex-row md:flex-4 w-full gap-4 md:gap-12">

                            <div className="flex flex-col items-center md:items-end gap-1 md:border-r md:border-white/10 md:pr-12 w-full">
                                <Calendar className="w-4 h-4 md:w-5 md:h-5 text-primary mb-1" />
                                <span className="text-zinc-400 text-[10px] md:text-xs font-mono uppercase tracking-widest">Age</span>
                                <span className="text-white font-heading font-bold text-base text-nowrap md:text-xl uppercase">17</span>
                            </div>
                            <div className="flex flex-col items-center md:items-end gap-1 w-full">
                                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary mb-1" />
                                <span className="text-zinc-400 text-[10px] md:text-xs font-mono uppercase tracking-widest">Location</span>
                                <span className="text-white font-heading font-bold text-base text-nowrap md:text-xl uppercase">Istanbul</span>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500"
            >
                <div className="h-12 w-[1px] bg-gradient-to-b from-transparent to-primary/50" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono opacity-50">Scroll</span>
            </motion.div>
        </section>
    );
}

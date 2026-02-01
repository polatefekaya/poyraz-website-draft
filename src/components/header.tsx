"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, Twitter, Youtube } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const links = [
    { href: "/", label: "Home" },
    { href: "/bio", label: "Bio" },
    { href: "/stats", label: "Stats" },
    { href: "/gallery", "label": "Gallery" },
    { href: "/contact", label: "Contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setMounted(true);
    }, []);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5"
        >
            <div className="mx-auto max-w-7xl px-4 md:px-8 h-20 flex items-center justify-between">
                <Link href="/" className="group relative z-50" onClick={() => setIsOpen(false)}>
                    <span className="font-heading text-2xl md:text-3xl text-white font-black italic tracking-tighter hover:text-primary transition-colors">
                        POYRAZ
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`font-sans font-bold uppercase text-sm tracking-widest transition-colors ${pathname === link.href ? "text-primary" : "text-zinc-400 hover:text-white"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <button className="bg-white text-black px-6 py-2 font-heading font-black uppercase text-sm hover:bg-primary transition-colors">
                        Follow
                    </button>
                </nav>

                {/* Mobile Nav Toggle */}
                <button
                    className="md:hidden text-white z-50 p-2 hover:text-primary transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <motion.div
                        animate={isOpen ? "open" : "closed"}
                        variants={{
                            open: { rotate: 180 },
                            closed: { rotate: 0 }
                        }}
                    >
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </motion.div>
                </button>

                {/* Mobile Nav Overlay Portal */}
                {mounted && createPortal(
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-xl flex flex-col p-8 md:hidden"
                            >
                                {/* Portal Header with Close Button */}
                                <div className="flex justify-between items-center h-12 mb-12">
                                    <span className="font-heading text-2xl text-white font-black italic tracking-tighter opacity-50">
                                        MENU
                                    </span>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="text-white p-2 hover:text-primary transition-colors"
                                    >
                                        <X className="w-8 h-8" />
                                    </button>
                                </div>

                                <nav className="flex flex-col items-start gap-4">
                                    {links.map((link, i) => (
                                        <motion.div
                                            key={link.href}
                                            initial={{ opacity: 0, x: -50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                            className="w-full"
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsOpen(false)}
                                                className={`block font-heading font-black italic uppercase text-6xl tracking-tighter transition-all duration-300 text-left ${pathname === link.href
                                                        ? "text-primary translate-x-4"
                                                        : "text-transparent stroke-white stroke-2 hover:text-white hover:stroke-0 hover:translate-x-4"
                                                    }`}
                                                style={{
                                                    WebkitTextStroke: pathname === link.href ? "0px" : "1px rgba(255,255,255,0.5)"
                                                }}
                                            >
                                                {link.label}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </nav>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="mt-auto flex gap-8 text-zinc-500"
                                >
                                    <Instagram className="w-6 h-6 hover:text-primary transition-colors" />
                                    <Twitter className="w-6 h-6 hover:text-primary transition-colors" />
                                    <Youtube className="w-6 h-6 hover:text-primary transition-colors" />
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
            </div>
        </motion.header>
    );
}

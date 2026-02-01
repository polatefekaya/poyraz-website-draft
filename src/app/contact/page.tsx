"use client";

import { Header } from "@/components/header";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <main className="bg-black min-h-screen selection:bg-primary selection:text-black">
            <Header />
            <div className="min-h-screen flex flex-col md:flex-row">
                {/* Left Side: Context & Vision */}
                <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-zinc-900 bg-zinc-950 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-50" />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10"
                    >
                        <h1 className="text-6xl md:text-8xl font-heading font-black uppercase text-white mb-8 tracking-tighter leading-[0.8]">
                            Let's <br />
                            <span className="text-transparent stroke-white stroke-2">Work</span>
                        </h1>
                        <p className="text-zinc-400 text-lg md:text-xl font-light mb-12 max-w-sm">
                            Open for club transfers, brand sponsorships, and media opportunities.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 border border-zinc-800 bg-zinc-900 group-hover:border-primary transition-colors">
                                    <Mail className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Management</h3>
                                    <p className="text-zinc-500 font-mono text-sm">contact@poyrazkaya.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-3 border border-zinc-800 bg-zinc-900 group-hover:border-primary transition-colors">
                                    <Phone className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Agency</h3>
                                    <p className="text-zinc-500 font-mono text-sm">+90 (555) 123 45 67</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-3 border border-zinc-800 bg-zinc-900 group-hover:border-primary transition-colors">
                                    <MapPin className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Base</h3>
                                    <p className="text-zinc-500 font-mono text-sm">Istanbul, Turkey</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Form */}
                <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-black">
                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-8 max-w-lg w-full mx-auto"
                    >
                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-zinc-500 tracking-wider">Identity</label>
                            <input type="text" className="w-full bg-transparent border-b border-zinc-800 py-4 text-white text-xl focus:outline-none focus:border-primary transition-colors placeholder:text-zinc-800 font-heading font-bold uppercase" placeholder="YOUR NAME / ORG" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-zinc-500 tracking-wider">Contact</label>
                            <input type="email" className="w-full bg-transparent border-b border-zinc-800 py-4 text-white text-xl focus:outline-none focus:border-primary transition-colors placeholder:text-zinc-800 font-heading font-bold uppercase" placeholder="EMAIL ADDRESS" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-zinc-500 tracking-wider">Details</label>
                            <textarea rows={4} className="w-full bg-zinc-900/50 border border-zinc-800 p-6 text-white text-lg focus:outline-none focus:border-primary transition-colors resize-none mb-4" placeholder="Tell us about your proposal..." />
                        </div>

                        <button className="group w-full py-6 bg-white hover:bg-primary transition-colors flex items-center justify-center gap-4">
                            <span className="font-heading font-black uppercase text-xl text-black">Send Proposal</span>
                            <Send className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.form>
                </div>
            </div>
        </main>
    );
}

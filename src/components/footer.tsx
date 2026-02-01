import Link from "next/link";
import { Twitter, Instagram, Youtube, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black border-t border-zinc-900 pt-24 pb-12">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-24">

                    {/* Column 1: Brand */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-block mb-6">
                            <span className="font-heading font-black text-3xl text-primary uppercase tracking-wide">Poyraz</span>
                        </Link>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                            Defining the next generation of football. <br />
                            Explosive speed, technical precision, and an unyielding will to win.
                        </p>
                    </div>

                    {/* Column 2: Navigation */}
                    <div className="lg:col-span-2 lg:col-start-6">
                        <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-6">Navigation</h3>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-zinc-500 hover:text-white transition-colors text-sm">Home</Link></li>
                            <li><Link href="/bio" className="text-zinc-500 hover:text-white transition-colors text-sm">Bio</Link></li>
                            <li><Link href="/stats" className="text-zinc-500 hover:text-white transition-colors text-sm">Stats</Link></li>
                            <li><Link href="/gallery" className="text-zinc-500 hover:text-white transition-colors text-sm">Gallery</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Socials */}
                    <div className="lg:col-span-2">
                        <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-6">Follow</h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm group">
                                    <Instagram className="w-4 h-4 group-hover:text-primary transition-colors" /> Instagram
                                </a>
                            </li>
                            <li>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm group">
                                    <Twitter className="w-4 h-4 group-hover:text-primary transition-colors" /> Twitter/X
                                </a>
                            </li>
                            <li>
                                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm group">
                                    <Youtube className="w-4 h-4 group-hover:text-primary transition-colors" /> YouTube
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Contact/Action */}
                    <div className="lg:col-span-3 lg:col-start-10">
                        <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-6">Contact</h3>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center w-full px-6 py-4 bg-zinc-900 text-white font-bold uppercase text-xs tracking-wider border border-zinc-800 hover:border-primary hover:text-primary transition-all"
                        >
                            Get in Touch
                        </Link>
                        <a href="mailto:contact@poyraz.com" className="flex items-center gap-2 mt-6 text-zinc-500 hover:text-white transition-colors text-sm">
                            <Mail className="w-4 h-4" /> contact@poyraz.com
                        </a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-zinc-600 text-xs">
                        &copy; {new Date().getFullYear()} Poyraz. All Rights Reserved.
                    </div>
                    <div className="flex gap-6">
                        <Link href="#" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

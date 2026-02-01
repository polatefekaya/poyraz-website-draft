"use client";

import { Bio } from "@/components/bio";
import { Header } from "@/components/header";
import { useContentStore } from "@/store/content";

function Timeline() {
    const { bio } = useContentStore();

    return (
        <section className="py-24 bg-black border-t border-zinc-900">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl font-heading font-black uppercase text-white mb-12 border-l-4 border-primary pl-6">
                    Career Path
                </h2>
                <div className="border-l border-zinc-800 ml-2 md:ml-0 space-y-12">
                    {bio.timeline.map((item, index) => (
                        <div key={index} className="relative pl-8 md:pl-12">
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-primary rounded-full ring-4 ring-black" />
                            <div className="text-primary font-mono font-bold mb-1">{item.year}</div>
                            <h3 className="text-xl font-bold text-white uppercase mb-2">{item.title}</h3>
                            <p className="text-zinc-400 leading-relaxed max-w-xl">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function BioPage() {
    return (
        <main className="bg-black min-h-screen selection:bg-primary selection:text-black pt-20">
            <Header />
            <Bio />
            <Timeline />
        </main>
    );
}

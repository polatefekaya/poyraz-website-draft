"use client";

import { useContentStore } from "@/store/content";
import { useState, useEffect } from "react";
import Masonry from "react-masonry-css";
import InfiniteScroll from "react-infinite-scroll-component";
import { Instagram, Twitter, Upload, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 2
};

export function Gallery() {
    const { gallery } = useContentStore();
    const [items, setItems] = useState(gallery);
    const [hasMore, setHasMore] = useState(true);

    // Initial load sync
    useEffect(() => {
        setItems(gallery);
    }, [gallery]);

    const fetchMoreData = () => {
        // Simulate network delay and append data
        setTimeout(() => {
            setItems(prev => [...prev, ...gallery.map(item => ({ ...item, id: Math.random().toString() }))]);
            // Limit to ~100 items for demo performance
            if (items.length > 100) {
                setHasMore(false);
            }
        }, 1000);
    };

    return (
        <section className="py-24 bg-black text-white relative min-h-screen">
            <div className="max-w-[1600px] mx-auto px-4 mb-16">
                <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter mb-4">
                    Visual <span className="text-primary">Journal</span>
                </h2>
                <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">
                    Life on and off the pitch.
                </p>
            </div>

            <InfiniteScroll
                dataLength={items.length}
                next={fetchMoreData}
                hasMore={hasMore}
                loader={
                    <div className="flex justify-center py-12">
                        <div className="w-8 h-8 border-4 border-zinc-800 border-t-primary rounded-full animate-spin" />
                    </div>
                }
                endMessage={
                    <p className="text-center text-zinc-600 font-mono text-xs py-12 uppercase tracking-widest">
                        End of Feed
                    </p>
                }
                className="px-4"
                style={{ overflow: 'hidden' }} // Fixes scrollbar issues
            >
                <Masonry
                    breakpointCols={breakpointColumnsObj}
                    className="flex w-auto -ml-4"
                    columnClassName="pl-4 bg-clip-padding"
                >
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "100px" }}
                            transition={{ duration: 0.5 }}
                            className="mb-4 relative group overflow-hidden bg-zinc-900 border border-zinc-800/50"
                        >
                            <img
                                src={item.url}
                                alt={item.description || "Gallery Image"}
                                className="w-full h-auto object-cover block filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 ease-out"
                                loading="lazy"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <div className="flex items-center gap-2 mb-2 text-primary text-xs font-mono uppercase tracking-wider">
                                        {item.source === 'instagram' && <Instagram className="w-3 h-3" />}
                                        {item.source === 'twitter' && <Twitter className="w-3 h-3" />}
                                        {item.source === 'upload' && <Upload className="w-3 h-3" />}
                                        <span>{item.date}</span>
                                    </div>
                                    <h3 className="text-lg font-bold uppercase text-white leading-tight mb-1">{item.title}</h3>
                                    <p className="text-zinc-400 text-xs line-clamp-2">{item.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </Masonry>
            </InfiniteScroll>
        </section>
    );
}

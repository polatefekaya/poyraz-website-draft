"use client";

import { useContentStore } from "@/store/content";
import * as Dialog from "@radix-ui/react-dialog";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { Play, ChevronRight, X, Search, LayoutGrid } from "lucide-react";
import { useState, useRef } from "react";
import YouTube, { YouTubeEvent } from "react-youtube";

export function MatchAnalyzer() {
    const { matches } = useContentStore();
    const [activeMatchId, setActiveMatchId] = useState(matches[0]?.id);
    const [playing, setPlaying] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const playerRef = useRef<any>(null);

    const activeMatch = matches.find((m) => m.id === activeMatchId);

    const filteredMatches = matches.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.date.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Extract Video ID helper
    const getVideoId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const activeVideoId = activeMatch ? getVideoId(activeMatch.youtubeUrl) : null;

    const onPlayerReady = (event: YouTubeEvent) => {
        playerRef.current = event.target;
    };

    const handleSeek = (seconds: number) => {
        if (playerRef.current) {
            playerRef.current.seekTo(seconds, true);
            playerRef.current.playVideo();
            setPlaying(true);
        }
    };

    if (!activeMatch) return null;

    return (
        <section className="py-12 md:py-24 bg-zinc-950 border-t border-zinc-900 relative">
            <div className="max-w-[1600px] mx-auto px-4">

                {/* Header & Match Selector */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                    <div>
                        <div className="text-primary font-mono text-sm uppercase tracking-widest mb-2">Match Analysis</div>
                        <h2 className="text-3xl md:text-5xl font-heading font-black uppercase text-white tracking-tighter">
                            {activeMatch.title}
                        </h2>
                        <p className="text-zinc-400 font-mono mt-2">{activeMatch.date}</p>
                    </div>

                    <Dialog.Root>
                        <Dialog.Trigger asChild>
                            <button className="flex items-center gap-2 bg-white text-black px-6 py-3 font-bold uppercase tracking-wider hover:bg-primary transition-colors">
                                <LayoutGrid className="w-5 h-5" />
                                Select Match
                            </button>
                        </Dialog.Trigger>
                        <Dialog.Portal>
                            <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 transition-opacity" />
                            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-zinc-900 border border-zinc-800 p-8 shadow-2xl z-50 focus:outline-none max-h-[85vh] flex flex-col">
                                <div className="flex items-center justify-between mb-8">
                                    <Dialog.Title className="text-2xl font-heading font-black uppercase text-white">
                                        Select a Match
                                    </Dialog.Title>
                                    <Dialog.Close asChild>
                                        <button className="text-zinc-500 hover:text-white transition-colors">
                                            <X className="w-6 h-6" />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                <div className="relative mb-6">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                    <input
                                        type="text"
                                        placeholder="Search matches..."
                                        className="w-full bg-black border border-zinc-700 py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary transition-colors"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-2 flex-1 min-h-0">
                                    {filteredMatches.map((match) => (
                                        <Dialog.Close key={match.id} asChild>
                                            <button
                                                onClick={() => {
                                                    setActiveMatchId(match.id);
                                                    setPlaying(false);
                                                }}
                                                className={`group relative overflow-hidden border transition-all text-left h-full flex flex-col ${activeMatchId === match.id ? "border-primary bg-zinc-800" : "border-zinc-800 bg-black hover:border-zinc-600"}`}
                                            >
                                                <div className="aspect-video relative w-full">
                                                    <img src={match.thumbnail} alt={match.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                                    {activeMatchId === match.id && (
                                                        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
                                                    )}
                                                </div>
                                                <div className="p-4 flex-1 flex flex-col">
                                                    <h4 className="font-bold text-white uppercase text-base mb-1 line-clamp-1 group-hover:text-primary transition-colors">{match.title}</h4>
                                                    <div className="text-xs text-zinc-500 font-mono mt-auto">{match.date}</div>
                                                </div>
                                            </button>
                                        </Dialog.Close>
                                    ))}
                                </div>
                            </Dialog.Content>
                        </Dialog.Portal>
                    </Dialog.Root>
                </div>

                {/* Analyzer Layout - Fixed Height on Desktop */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-zinc-800 bg-black h-auto lg:h-[700px]">
                    {/* Video Player Area */}
                    <div className="lg:col-span-2 w-full aspect-video lg:aspect-auto lg:h-full relative bg-black flex items-center justify-center border-b lg:border-b-0 lg:border-r border-zinc-800 group overflow-hidden">
                        {activeVideoId ? (
                            <YouTube
                                videoId={activeVideoId}
                                onReady={onPlayerReady}
                                onPlay={() => setPlaying(true)}
                                onPause={() => setPlaying(false)}
                                opts={{
                                    width: '100%',
                                    height: '100%',
                                    playerVars: {
                                        autoplay: 0,
                                        controls: 1,
                                        rel: 0,
                                        modestbranding: 1
                                    },
                                }}
                                className="w-full h-full"
                                iframeClassName="w-full h-full"
                            />
                        ) : (
                            <div className="text-zinc-500 font-mono">Invalid Video URL</div>
                        )}
                    </div>

                    {/* Highlights Sidebar */}
                    <div className="lg:col-span-1 flex flex-col h-[500px] lg:h-full bg-zinc-950 overflow-hidden">
                        <div className="p-6 border-b border-zinc-800 bg-zinc-900/30 flex items-center justify-between shrink-0">
                            <h3 className="text-lg font-heading font-black uppercase text-white">Highlights Reel</h3>
                            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded font-mono">{activeMatch.highlights.length} clips</span>
                        </div>

                        <ScrollArea.Root className="w-full flex-1 overflow-hidden bg-zinc-950 relative">
                            <ScrollArea.Viewport className="w-full h-full">
                                <div className="divide-y divide-zinc-800/50">
                                    {activeMatch.highlights.map((highlight) => (
                                        <button
                                            key={highlight.id}
                                            onClick={() => handleSeek(highlight.time)}
                                            className="w-full text-left p-6 hover:bg-zinc-900 transition-all group flex gap-4 items-start border-l-2 border-transparent hover:border-primary"
                                        >
                                            <div className="shrink-0 pt-1">
                                                <span className="inline-flex items-center justify-center h-8 min-w-[3rem] px-2 bg-zinc-900 border border-zinc-800 text-primary font-mono text-xs font-bold rounded group-hover:bg-primary group-hover:text-black transition-colors">
                                                    {Math.floor(highlight.time / 60)}:{String(highlight.time % 60).padStart(2, '0')}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-bold text-white uppercase tracking-wide text-sm truncate group-hover:text-primary transition-colors">
                                                    {highlight.label}
                                                </h4>
                                                <p className="text-sm text-zinc-500 mt-2 leading-relaxed line-clamp-2 group-hover:text-zinc-400">
                                                    {highlight.description}
                                                </p>
                                            </div>
                                            <div className="shrink-0 self-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                                                <ChevronRight className="w-4 h-4 text-primary" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </ScrollArea.Viewport>
                            <ScrollArea.Scrollbar orientation="vertical" className="flex select-none touch-none p-0.5 bg-zinc-900 transition-colors w-[10px] hover:bg-zinc-800 z-10">
                                <ScrollArea.Thumb className="flex-1 bg-zinc-700 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px] before:min-h-[44px]" />
                            </ScrollArea.Scrollbar>
                        </ScrollArea.Root>
                    </div>
                </div>
            </div>
        </section>
    );
}

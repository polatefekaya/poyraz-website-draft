"use client";

import { Header } from "@/components/header";
import { Stats } from "@/components/stats";
import { useContentStore } from "@/store/content";

function SeasonTable() {
    const { seasonStats } = useContentStore();

    return (
        <section className="py-24 bg-zinc-950 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-heading font-black uppercase text-white mb-12 border-l-4 border-white pl-4">
                    Season Breakdown
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-zinc-800 text-zinc-500 uppercase text-xs font-bold tracking-wider">
                                <th className="py-4 pr-8">Season</th>
                                <th className="py-4 pr-8">Team</th>
                                <th className="py-4 pr-8 text-right">Matches</th>
                                <th className="py-4 pr-8 w-1/4">Goals</th>
                                <th className="py-4 text-right">Assists</th>
                            </tr>
                        </thead>
                        <tbody className="text-white font-mono text-sm">
                            {seasonStats.map((stat, i) => (
                                <tr key={i} className="border-b border-zinc-900 hover:bg-zinc-900/50 transition-colors group">
                                    <td className="py-6 pr-8 font-bold text-primary group-hover:text-white transition-colors">{stat.season}</td>
                                    <td className="py-6 pr-8 text-zinc-300">{stat.team}</td>
                                    <td className="py-6 pr-8 text-right text-zinc-400">{stat.matches}</td>
                                    <td className="py-6 pr-8">
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold w-6 text-right">{stat.goals}</span>
                                            <div className="h-2 bg-zinc-800 flex-1 relative max-w-[200px]">
                                                <div
                                                    className="absolute inset-y-0 left-0 bg-primary/80 group-hover:bg-primary transition-colors"
                                                    style={{ width: `${Math.min((stat.goals / 40) * 100, 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 text-right text-zinc-400">{stat.assists}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}

export default function StatsPage() {
    return (
        <main className="bg-black min-h-screen selection:bg-primary selection:text-black pt-20">
            <Header />
            <Stats />
            <SeasonTable />
        </main>
    );
}

import { create } from 'zustand';

interface Bio {
    headline: string;
    story: string;
    age: number;
    height: string;
    weight: string;
    position: string;
    club: string;
    nationality: string;
    timeline: { year: string; title: string; description: string }[];
}

interface Stat {
    id: string;
    label: string;
    value: number;
    suffix?: string;
    trend?: string;
    trendLabel?: string;
}

interface SeasonStat {
    season: string;
    team: string;
    matches: number;
    goals: number;
    assists: number;
    minutes: number;
}

interface MediaItem {
    id: string;
    type: 'image' | 'video';
    url: string;
    thumbnail?: string;
    description?: string;
    size?: 'small' | 'medium' | 'large' | 'tall' | 'wide';
    source: 'instagram' | 'upload' | 'twitter';
    date: string;
    title: string;
    link?: string;
}

interface MatchHighlight {
    id: string;
    time: number; // seconds
    label: string;
    description: string;
}

interface Match {
    id: string;
    title: string;
    date: string;
    youtubeUrl: string;
    thumbnail: string;
    highlights: MatchHighlight[];
}

interface ContentState {
    bio: Bio;
    stats: Stat[];
    seasonStats: SeasonStat[];
    gallery: MediaItem[];
    matches: Match[];
    isLoading: boolean;
}

export const useContentStore = create<ContentState>((set) => ({
    isLoading: false,
    bio: {
        headline: "The Architect of Attack",
        story: "Born in Istanbul, Poyraz developed his passion for football on the narrow streets of his neighborhood before being scouted by top academies. Known for his explosive acceleration, clinical finishing, and vision, he operates primarily as a winger or forward. His playstyle mimics the relentless wind he is named after—unpredictable, powerful, and constantly moving. After a breakout season in the U19 league where he shattered goal-scoring records, he is now ready for the professional stage.",
        age: 19,
        height: "1.85m",
        weight: "78kg",
        position: "Forward / Left Winger",
        club: "Free Agent",
        nationality: "Turkey",
        timeline: [
            { year: "2015", title: "Academy Entry", description: "Joined the youth academy of a local top-tier club." },
            { year: "2019", title: "U16 Captaincy", description: "Led the U16 team to the regional championship finals." },
            { year: "2023", title: "U19 Breakout", description: "Scored 22 goals in 28 matches, becoming the league top scorer." },
            { year: "2025", title: "Pro Transition", description: "Training with senior squads and preparing for professional debut." }
        ]
    },
    stats: [
        { id: '1', label: "Academy Goals", value: 84, trend: "+12%", trendLabel: "vs last year" },
        { id: '2', label: "Assists", value: 45, trend: "+5", trendLabel: "last 10 games" },
        { id: '3', label: "Man of Match", value: 12, trend: "Top 1%", trendLabel: "league rank" },
        { id: '4', label: "Top Speed (km/h)", value: 34.8, suffix: "", trend: "+1.2%", trendLabel: "vs avg" },
    ],
    seasonStats: [
        { season: "2024/25", team: "U19 Squad", matches: 28, goals: 22, assists: 10, minutes: 2450 },
        { season: "2023/24", team: "U19 Squad", matches: 15, goals: 8, assists: 5, minutes: 1100 },
        { season: "2022/23", team: "U17 Squad", matches: 30, goals: 25, assists: 12, minutes: 2600 },
    ],
    gallery: [
        {
            id: '1',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=2568&auto=format&fit=crop',
            size: 'large',
            title: "Focus Check",
            description: "Mental preparation before the derby.",
            source: 'instagram',
            date: '2d ago',
            link: '#'
        },
        {
            id: '2',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=1287&auto=format&fit=crop',
            size: 'tall',
            title: "Training Day",
            description: "New drills with the squad.",
            source: 'upload',
            date: '1w ago'
        },
        {
            id: '3',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=1287&auto=format&fit=crop',
            size: 'wide',
            title: "Victory Lap",
            description: "Thank you to the fans for the support!",
            source: 'twitter',
            date: '2w ago',
            link: '#'
        },
        {
            id: '4',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1335&auto=format&fit=crop',
            size: 'large',
            title: "Matchday Atmosphere",
            description: "Nothing beats this feeling.",
            source: 'instagram',
            date: '3w ago',
            link: '#'
        },
        {
            id: '5',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?q=80&w=2323&auto=format&fit=crop',
            size: 'medium',
            title: "Tactical Brief",
            description: "Learning every day.",
            source: 'upload',
            date: '1mo ago'
        },
        {
            id: '6',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2370&auto=format&fit=crop',
            size: 'medium',
            title: "Recovery",
            description: "Ice baths and physio.",
            source: 'instagram',
            date: '1mo ago',
            link: '#'
        },
        {
            id: '7',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=1349&auto=format&fit=crop',
            size: 'tall',
            title: "Away Days",
            description: "Traveling with the team.",
            source: 'twitter',
            date: '2mo ago',
            link: '#'
        },
        {
            id: '8',
            type: 'image',
            url: 'https://images.unsplash.com/photo-1518605348416-899b9b4d4a2e?q=80&w=2557&auto=format&fit=crop',
            size: 'wide',
            title: "Night Lights",
            description: "Stadium under the floodlights.",
            source: 'instagram',
            date: '2mo ago',
            link: '#'
        },
    ],
    matches: [
        {
            id: 'm1',
            title: "Season Highlights 2024/25",
            date: "Updated: 15 May 2025",
            youtubeUrl: "https://www.youtube.com/watch?v=caLjenMY0e0",
            thumbnail: "https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2370&auto=format&fit=crop",
            highlights: [
                { id: 'h1', time: 0, label: "Intro", description: "Season compilation intro." },
                { id: 'h2', time: 15, label: "First Touch Skill", description: "Controlling a high ball under pressure." },
                { id: 'h3', time: 42, label: "Solo Goal vs Rivals", description: "Dribbling past 3 defenders to score." },
                { id: 'h4', time: 85, label: "Assist to Striker", description: "Precision through ball behind the defense." },
                { id: 'h5', time: 124, label: "Defensive Track Back", description: "Winning the ball in defensive third." },
                { id: 'h6', time: 156, label: "Long Range Effort", description: "Hitting the bar from 30 yards." },
                { id: 'h7', time: 195, label: "Winning Goal", description: "Last minute header to secure the win." }
            ]
        },
        {
            id: 'm2',
            title: "U19 Cup Final",
            date: "10 Aug 2024",
            youtubeUrl: "https://www.youtube.com/watch?v=caLjenMY0e0",
            thumbnail: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1335&auto=format&fit=crop",
            highlights: [
                { id: 'h8', time: 10, label: "Kickoff", description: "Start of the match." },
                { id: 'h9', time: 65, label: "Free Kick Goal", description: "Curled into top corner." },
                { id: 'h10', time: 110, label: "Skill Run", description: "Nutmeg on the full back." }
            ]
        }
    ]
}));

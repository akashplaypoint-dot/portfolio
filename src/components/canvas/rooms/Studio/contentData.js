/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

// Sample content data - replace with real content later
const RAW_CONTENT_DATA = [
    {
        id: "yt-001",
        platform: "youtube",
        title: "COMMENTORY BD \u2014 AI Videos",
        description: "AI-focused videos and commentary on the COMMENTORY BD YouTube channel.",
        thumbnail: null,
        url: "https://t.me/akashexpress",
    },
    {
        id: "yt-002",
        platform: "youtube",
        title: "Xgram \u2014 Building a Telegram Client",
        description: "Reels, Music, Ghost Mode, Bangla translator and themes in a third-party Telegram Android client.",
        thumbnail: null,
        url: "https://github.com/akashplaypoint-dot/xgram",
    },
    {
        id: "yt-003",
        platform: "youtube",
        title: "Telegram Bots with Python",
        description: "Search bots, temp-mail OTP bots and payment bots built with Python and aiogram.",
        thumbnail: null,
        url: "https://github.com/akashplaypoint-dot/akash-search",
    },
    {
        id: "blog-001",
        platform: "blog",
        title: "AKASH EXPRESS on Telegram",
        description: "Follow @akashexpress for project updates, AI posts and announcements.",
        thumbnail: null,
        url: "https://t.me/akashexpress",
    },
    {
        id: "blog-002",
        platform: "blog",
        title: "Open Source on GitHub",
        description: "Android apps, bots and web experiments \u2014 all open on GitHub.",
        thumbnail: null,
        url: "https://github.com/akashplaypoint-dot",
    },
    {
        id: "blog-003",
        platform: "blog",
        title: "Stranger Chat & Adda",
        description: "React, TypeScript and Supabase Realtime social app experiments.",
        thumbnail: null,
        url: "https://github.com/akashplaypoint-dot",
    },
    {
        id: "tt-001",
        platform: "tiktok",
        title: "Facebook AI Reels",
        description: "Short AI videos and Reels for Facebook audiences.",
        thumbnail: null,
        url: "https://akashexpress.vercel.app",
    },
    {
        id: "tt-002",
        platform: "tiktok",
        title: "AI Tools, Explained Simply",
        description: "Practical AI tips and tools, explained for everyone.",
        thumbnail: null,
        url: "https://t.me/akashexpress",
    }
];

const ytTextures = ['/textures/studio/tv_front.webp', '/textures/studio/tv_front.webp'];
const ytPaintedTextures = ['/textures/studio/tv_front_painted.webp', '/textures/studio/tv_front_painted.webp'];
const blogTextures = ['/textures/studio/monitor_front.webp'];
const blogPaintedTextures = ['/textures/studio/monitor_front_painted.webp'];
const ttTextures = ['/textures/studio/phone_front.webp'];
const ttPaintedTextures = ['/textures/studio/phone_front_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};

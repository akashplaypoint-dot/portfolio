// AKASH EXPRESS — local SEO plugin.
// Generates JSON-LD, semantic HTML fallback and llms.txt from local data only.
// No external CMS is contacted at build time.

const SITE = 'https://akashexpress.vercel.app';
const PERSON = {
    name: 'AKASH EXPRESS',
    alternateName: ['Akash Kumar', 'Akash Express'],
    jobTitle: 'Founder & Full-Stack Developer',
    description: "Founder & Full-Stack Developer building Android apps, web platforms, APIs and Telegram bots. Open-source enthusiast and AI & technology explorer from Bangladesh.",
    email: 'akashplaypoint@gmail.com',
    sameAs: [
        'https://github.com/akashplaypoint-dot',
        'https://t.me/akashexpress',
        'https://x.com/akashexpressed',
    ],
    knowsAbout: ['Android', 'Java', 'React', 'TypeScript', 'JavaScript', 'Python', 'aiogram', 'Supabase', 'PostgreSQL', 'Telegram Bot API', 'APIs', 'AI Tools'],
};
const PROJECTS = [
    { title: "Xgram", url: "https://github.com/akashplaypoint-dot/xgram", description: "A third-party Telegram Android client with Reels, Music, Ghost Mode, Bangla translator, custom themes and a no-account Demo Mode.", techStack: ["Android", "Java", "Telegram API"] },
    { title: "Akash Search", url: "https://github.com/akashplaypoint-dot/akash-search", description: "A Telegram search bot with indexed public content, favorites, pagination and admin-managed indexing.", techStack: ["Python", "aiogram", "PostgreSQL", "Docker"] },
    { title: "Temp Mail Bot", url: "https://github.com/akashplaypoint-dot/temp-mail-telegram-bot", description: "A Telegram temporary-email and OTP notification bot powered by the Mail.tm API.", techStack: ["Python", "aiogram", "SQLite"] },
    { title: "Galaxy War Bot", url: "https://github.com/akashplaypoint-dot/galaxy-war-payment-bot", description: "A Telegram payment bot for the Galaxy War game ecosystem.", techStack: ["Python", "Telegram Bot API"] },
    { title: "Skytube Web", url: "https://github.com/akashplaypoint-dot/skytube-web", description: "A web front-end experiment for browsing video content in the browser.", techStack: ["HTML", "CSS", "JavaScript"] },
    { title: "Stranger Chat", url: "https://github.com/akashplaypoint-dot", description: "Anonymous stranger-chat and Adda social app experiments built with React, TypeScript and Supabase Realtime.", techStack: ["React", "TypeScript", "Supabase"] },
    { title: "Commentory Bd", url: "https://t.me/akashexpress", description: "AI-focused content creation: YouTube channel COMMENTORY BD, Facebook AI posts and Reels, and the Akash Express Telegram channel.", techStack: ["AI Content", "YouTube", "Facebook"] }
];
const SITE_TITLE = 'AKASH EXPRESS | Full-Stack Developer Portfolio';
const SITE_DESCRIPTION = 'Interactive 3D portfolio of AKASH EXPRESS (Akash Kumar) — Android apps, web platforms, APIs, Telegram bots and AI projects from Bangladesh.';

function buildJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': SITE + '/#person',
                name: PERSON.name,
                alternateName: PERSON.alternateName,
                url: SITE,
                jobTitle: PERSON.jobTitle,
                description: PERSON.description,
                email: 'mailto:' + PERSON.email,
                address: { '@type': 'PostalAddress', addressCountry: 'BD' },
                knowsAbout: PERSON.knowsAbout,
                sameAs: PERSON.sameAs,
            },
            {
                '@type': 'WebSite',
                '@id': SITE + '/#website',
                url: SITE,
                name: SITE_TITLE,
                description: SITE_DESCRIPTION,
                publisher: { '@id': SITE + '/#person' },
            },
            {
                '@type': 'ProfilePage',
                '@id': SITE + '/#profilepage',
                url: SITE,
                mainEntity: { '@id': SITE + '/#person' },
            },
            {
                '@type': 'ItemList',
                '@id': SITE + '/#projectslist',
                name: 'Projects by AKASH EXPRESS',
                numberOfItems: PROJECTS.length,
                itemListElement: PROJECTS.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: {
                        '@type': 'CreativeWork',
                        name: p.title,
                        description: p.description,
                        url: p.url,
                        keywords: p.techStack.join(', '),
                        creator: { '@id': SITE + '/#person' },
                    },
                })),
            },
        ],
    };
}

function buildLlmsTxt() {
    let content = `# ${SITE_TITLE}\n> ${SITE_DESCRIPTION}\n\n`;
    content += `## About\n${PERSON.description}\n\n`;
    content += `## Skills\n- ${PERSON.knowsAbout.join(', ')}\n\n`;
    content += `## Projects\n`;
    PROJECTS.forEach(p => {
        content += `- [${p.title}](${p.url}): ${p.description} (Tech: ${p.techStack.join(', ')})\n`;
    });
    content += `\n## Contact\n- Email: ${PERSON.email}\n- GitHub: https://github.com/akashplaypoint-dot\n- Telegram: https://t.me/akashexpress\n- X: https://x.com/akashexpressed\n- Website: ${SITE}\n- YouTube: COMMENTORY BD\n`;
    return content;
}

function buildSeoHtml() {
    const items = PROJECTS.map(p =>
        `      <li>\n        <h3>${p.title}</h3>\n        <p>${p.description}</p>\n        <a href="${p.url}">Visit ${p.title}</a>\n      </li>`).join('\n');
    return `\n<div id="seo-content" class="sr-only-seo">\n  <header>\n    <h1>${SITE_TITLE}</h1>\n    <p>${SITE_DESCRIPTION}</p>\n  </header>\n  <section id="about">\n    <h2>About AKASH EXPRESS</h2>\n    <p>${PERSON.description}</p>\n    <a href="https://github.com/akashplaypoint-dot">GitHub</a>\n    <a href="https://t.me/akashexpress">Telegram</a>\n    <a href="mailto:${PERSON.email}">Email</a>\n  </section>\n  <section id="projects">\n    <h2>Projects</h2>\n    <ul>\n${items}\n    </ul>\n  </section>\n</div>\n`;
}

export function generateSeoHtml() {
    return {
        name: 'akash-express-seo-plugin',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.url === '/llms.txt') {
                    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                    res.end(buildLlmsTxt());
                } else {
                    next();
                }
            });
        },
        transformIndexHtml(html) {
            const jsonLdScript = `\n  <script type="application/ld+json">\n${JSON.stringify(buildJsonLd(), null, 2)}\n  </script>\n`;
            let transformed = html
                .replace(/<title>(.*?)<\/title>/, `<title>${SITE_TITLE}</title>`)
                .replace(/(<meta name="description"\s+content=")[^"]*(" \/>)/, `$1${SITE_DESCRIPTION}$2`)
                .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(" \/>)/i, `$1${SITE_TITLE}$2`)
                .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(" \/>)/i, `$1${SITE_DESCRIPTION}$2`)
                .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(" \/>)/i, `$1${SITE_TITLE}$2`)
                .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(" \/>)/i, `$1${SITE_DESCRIPTION}$2`)
                .replace('</head>', `${jsonLdScript}</head>`);
            if (transformed.includes('id="seo-content"')) {
                transformed = transformed.replace(/<div id="seo-content" class="sr-only-seo">[\s\S]*?<\/div>/, buildSeoHtml());
            } else {
                transformed = transformed.replace('</body>', `${buildSeoHtml()}</body>`);
            }
            return transformed;
        },
        generateBundle() {
            this.emitFile({ type: 'asset', fileName: 'llms.txt', source: buildLlmsTxt() });
        },
    };
}

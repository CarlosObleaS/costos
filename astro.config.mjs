import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
    site: 'https://CarlosObleaS.github.io',
    base: '/costos/',
    integrations: [
        starlight({
            title: 'Curso de Costos',
            // --- ESTA ES LA PARTE QUE FALTA ---
            customCss: [
                './src/styles/custom.css',
            ],
            // ----------------------------------
            sidebar: [
                {
                    label: 'Guides',
                    autogenerate: { directory: 'guides' },
                },
            ],
        }),
    ],
    markdown: {
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
    },
});
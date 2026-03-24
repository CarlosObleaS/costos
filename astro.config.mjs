import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://CarlosObleaS.github.io', // Tu URL de GitHub Pages
	base: '/costos/', // El nombre de tu repositorio
	integrations: [
		starlight({
			title: 'Curso de Costos', // Cámbialo aquí de una vez
			sidebar: [
				{
					label: 'Guides',
					autogenerate: { directory: 'guides' },
				},
			],
		}),
	],
});
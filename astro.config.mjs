// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import remarkAlerts from './src/lib/remark-alerts.mjs';
import remarkDemo from './src/lib/remark-demo.mjs';
import remarkWeekly from './src/lib/remark-weekly.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://haneulworks.github.io',
	integrations: [mdx(), sitemap()],
	redirects: {
		// 예전 '전체 글' 주소 → 아카이브
		'/blog': '/archives/',
	},
	markdown: {
		remarkPlugins: [remarkAlerts, remarkDemo, remarkWeekly],
		shikiConfig: {
			// 라이트/다크 모드 각각의 코드 색상
			themes: { light: 'github-light', dark: 'github-dark' },
		},
	},
});

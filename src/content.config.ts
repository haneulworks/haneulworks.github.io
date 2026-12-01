import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_KEYS } from './categories';
import { LEVEL_KEYS } from './levels';

const blog = defineCollection({
	// src/content/blog/ 안의 .md/.mdx 파일 (밑줄로 시작하는 파일은 제외 — 템플릿용)
	loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// 카테고리 — src/categories.ts 에 정의된 값만 허용 (예: 'dev/html-css', 'weekly')
			category: z.enum(CATEGORY_KEYS).optional(),
			// 난이도 — basic(기본) | beginner(초급) | intermediate(중급) | advanced(고급)
			level: z.enum(LEVEL_KEYS).optional(),
			tags: z.array(z.string()).default([]),
			// true 이면 홈 목록 맨 위에 고정
			pin: z.boolean().default(false),
			// true 이면 로컬(dev)에서만 보이고 배포 빌드에서는 빠짐
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };

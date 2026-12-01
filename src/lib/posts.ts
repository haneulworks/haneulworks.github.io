import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 배포 빌드에서는 draft 글 제외, 최신순 정렬 */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 고정 글 먼저, 나머지는 최신순 */
export function sortPinnedFirst(posts: Post[]) {
	return [...posts].sort((a, b) => Number(!!b.data.pin) - Number(!!a.data.pin));
}

export function lastModified(post: Post) {
	return post.data.updatedDate ?? post.data.pubDate;
}

/** 최근 수정된 글 */
export async function getRecentlyUpdated(limit = 5) {
	const posts = await getPosts();
	return [...posts].sort((a, b) => lastModified(b).valueOf() - lastModified(a).valueOf()).slice(0, limit);
}

/** 태그별 글 수 (많은 순) */
export async function getTagCounts() {
	const counts = new Map<string, number>();
	for (const post of await getPosts()) {
		for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'));
}

export function tagSlug(tag: string) {
	return tag.toLowerCase().replace(/\s+/g, '-');
}

export function tagHref(tag: string) {
	return `/tags/${tagSlug(tag)}/`;
}

/** 읽는 시간(분) — 한글 기준 분당 약 500자, 코드는 절반 비중으로 계산 */
export function readingMinutes(body = '') {
	const code = (body.match(/```[\s\S]*?```/g) ?? []).join('');
	const text = body.replace(/```[\s\S]*?```/g, '');
	const chars = text.replace(/\s+/g, '').length + code.replace(/\s+/g, '').length * 0.5;
	return Math.max(1, Math.round(chars / 500));
}

/** 본문에서 검색용 일반 텍스트 추출 */
export function plainText(body = '') {
	return body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`([^`]*)`/g, '$1')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[#>*_|]+/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

import { getCollection } from 'astro:content';

/** 배포 빌드에서는 draft 글 제외, 최신순 정렬 */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

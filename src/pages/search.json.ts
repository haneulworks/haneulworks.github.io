// 사이트 검색용 인덱스 (빌드 시 생성)
import { categoryLabel } from '../categories';
import { getPosts, plainText } from '../lib/posts';

export async function GET() {
	const posts = await getPosts();
	const items = posts.map((p) => ({
		title: p.data.title,
		url: `/blog/${p.id}/`,
		description: p.data.description,
		category: p.data.category ? categoryLabel(p.data.category) : '',
		tags: p.data.tags,
		date: p.data.pubDate.toISOString().slice(0, 10),
		text: plainText(p.body).slice(0, 5000),
	}));
	return new Response(JSON.stringify(items), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
}

// 카테고리(메뉴) 구조 — 여기만 고치면 헤더 메뉴·카테고리 페이지·글 frontmatter 검증에 모두 반영됩니다.
export const CATEGORIES = [
	{
		slug: 'dev',
		name: '개발',
		description: '작업하면서 알게 된 것들',
		subs: [
			{ slug: 'html-css', name: 'HTML·CSS' },
			{ slug: 'javascript', name: 'JavaScript' },
			{ slug: 'etc', name: '기타' },
		],
	},
	{
		slug: 'ai',
		name: '에이전트 노트',
		description: 'AI 에이전트를 활용해 작업한 방법과 기록',
		subs: [
			{ slug: 'tools', name: '도구 사용법' },
			{ slug: 'prompts', name: '프롬프트 모음' },
			{ slug: 'cases', name: '실전 기록' },
		],
	},
	{
		slug: 'interaction',
		name: '인터랙션',
		description: '미리보기로 바로 보고 복사해 쓰는 인터랙션 모음',
		subs: [
			{ slug: 'button', name: '버튼' },
			{ slug: 'menu', name: '메뉴·내비게이션' },
			{ slug: 'effect', name: '스크롤·효과' },
			{ slug: 'library', name: '라이브러리' },
		],
	},
	{
		slug: 'tools',
		name: '도구',
		description: '개발 환경 설정과 도구 사용법',
		subs: [
			{ slug: 'editor', name: '에디터' },
			{ slug: 'git', name: 'Git·GitHub' },
			{ slug: 'terminal', name: '터미널·서버' },
		],
	},
	{
		slug: 'cheatsheet',
		name: '치트시트',
		description: '필요할 때 빠르게 찾아보는 정리 모음',
		subs: [
			{ slug: 'shortcuts', name: '단축키' },
			{ slug: 'sites', name: '추천 사이트' },
		],
	},
	{
		slug: 'weekly',
		name: '주간 이슈',
		description: '이번 주 국내·해외에서 가장 화제가 된 이슈 TOP3를 한눈에 정리합니다',
		subs: [],
	},
] as const;

type Top = (typeof CATEGORIES)[number];

/** frontmatter `category` 에 쓸 수 있는 값: 하위 분류가 있으면 'dev/css' 형태, 없으면 'weekly' */
export const CATEGORY_KEYS = CATEGORIES.flatMap((c: Top) =>
	c.subs.length ? c.subs.map((s) => `${c.slug}/${s.slug}`) : [c.slug],
) as [string, ...string[]];

export function categoryHref(key: string) {
	return `/category/${key}/`;
}

/** 'dev/html-css' → { top, sub } */
export function findCategory(key: string) {
	const [topSlug, subSlug] = key.split('/');
	const top = CATEGORIES.find((c) => c.slug === topSlug);
	const sub = top?.subs.find((s) => s.slug === subSlug);
	return { top, sub };
}

export function categoryLabel(key: string) {
	const { top, sub } = findCategory(key);
	return [top?.name, sub?.name].filter(Boolean).join(' › ');
}

// 글 난이도 — frontmatter `level` 에 쓰는 값
export const LEVELS = {
	basic: { label: '기본', desc: '용어·개념 정리, 처음 접하는 사람도 바로 따라할 수 있는 내용' },
	beginner: { label: '초급', desc: '실무 1~2년차가 자주 쓰는 기본 구현' },
	intermediate: { label: '중급', desc: '성능·접근성·구조까지 고려한 실무 구현' },
	advanced: { label: '고급', desc: '브라우저 동작 원리, 설계 판단이 필요한 내용' },
} as const;

export type Level = keyof typeof LEVELS;
export const LEVEL_KEYS = Object.keys(LEVELS) as [Level, ...Level[]];

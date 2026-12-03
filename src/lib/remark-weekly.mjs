// 주간 이슈(category: weekly) 글 전용: 이슈 하나(### 제목 ~ 원문)를 카드 하나로 묶는다.
// 글 파일(마크다운)은 그대로 두고 화면만 바꾼다 — 예약 작업이 쓰는 형식을 바꿀 필요 없음.
//
//   ### 1. 제목          → <section class="issue">
//   **분야** 경제            <p class="issue-meta"><span class="issue-rank">01</span><span class="issue-field">경제</span></p>
//   요약 문단                <h3>제목</h3> <p>요약</p>
//   **화제가 된 이유** ...    <p class="issue-why">…</p>
//   **원문** [..](..)        <p class="issue-src">…</p></section>

const textOf = (node) =>
	node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

// 문단이 **라벨** 로 시작하면 라벨 글자를 돌려준다
function leadLabel(node) {
	if (node.type !== 'paragraph') return null;
	const first = node.children[0];
	return first?.type === 'strong' ? textOf(first).trim() : null;
}

const span = (className, value) => ({
	type: 'emphasis',
	data: { hName: 'span', hProperties: { className: [className] } },
	children: [{ type: 'text', value }],
});

function buildIssue(nodes) {
	const [heading, ...rest] = nodes;
	let rank = null;

	// "1. 제목" → 순위는 따로 떼어 낸다
	const first = heading.children[0];
	if (first?.type === 'text') {
		const m = first.value.match(/^(\d+)\.\s+/);
		if (m) {
			rank = m[1].padStart(2, '0');
			first.value = first.value.slice(m[0].length);
		}
	}

	let field = null;
	const body = [];
	for (const node of rest) {
		const label = leadLabel(node);
		if (label === '분야') {
			field = node.children.slice(1).map(textOf).join('').trim();
			continue;
		}
		if (label === '화제가 된 이유') node.data = { hProperties: { className: ['issue-why'] } };
		if (label === '원문') {
			// 링크를 한 줄에 하나씩 (" · " 구분자는 버림)
			const links = node.children.filter((c) => c.type === 'link');
			body.push({
				type: 'weeklySrc',
				data: { hName: 'div', hProperties: { className: ['issue-src'] } },
				children: [
					span('issue-src-label', '원문'),
					{
						type: 'weeklyList',
						data: { hName: 'ul' },
						children: links.map((link) => ({ type: 'weeklyItem', data: { hName: 'li' }, children: [link] })),
					},
				],
			});
			continue;
		}
		body.push(node);
	}

	const meta = [];
	if (rank) meta.push(span('issue-rank', rank));
	if (field) meta.push(span('issue-field', field));

	return {
		type: 'weeklyIssue',
		data: { hName: 'section', hProperties: { className: ['issue'] } },
		children: [
			...(meta.length ? [{ type: 'paragraph', data: { hProperties: { className: ['issue-meta'] } }, children: meta }] : []),
			heading,
			...body,
		],
	};
}

export default function remarkWeekly() {
	return (tree, file) => {
		if (file.data?.astro?.frontmatter?.category !== 'weekly') return;

		const out = [];
		let current = null;
		const flush = () => {
			if (current) out.push(buildIssue(current));
			current = null;
		};

		for (const node of tree.children) {
			if (node.type === 'heading' && node.depth === 3) {
				flush();
				current = [node];
			} else if (current && !(node.type === 'heading' && node.depth <= 2) && node.type !== 'blockquote') {
				current.push(node);
			} else {
				flush();
				out.push(node);
			}
		}
		flush();
		tree.children = out;
	};
}

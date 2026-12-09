// 코드 미리보기: 코드 블록 언어 뒤에 demo 를 붙이면, 그 코드들을 합쳐 실행한 결과 창이
// 글 맨 끝(또는 <!-- demo --> 자리)에 "직접 해보기" 소제목과 함께 한 번만 붙습니다.
// 결과 창에서 "코드 수정"을 누르면 직접 고쳐 보며 바로 확인할 수 있습니다.
//
//   ```html demo          → 미리보기에 들어가는 코드 (html·css·js 끼리 합쳐서 실행)
//   ```html demo hidden   → 실행에만 쓰고 본문에는 안 보이는 코드 (예시용 더미 내용 등)
//   ```js demo height=400 → 결과 창 높이 고정 (기본은 내용 높이에 맞춤)
//   ```js demo lib=jquery → jQuery 불러오기
//   <!-- demo -->          → 미리보기를 글 끝이 아닌 이 자리에 넣기 (미리보기 뒤에 다른 내용을 둘 때)
//
// 미리보기 여러 개 (인터랙션 모음처럼 항목마다 결과 창이 필요할 때):
//   ```html demo=x        → 이름이 x 인 미리보기. 같은 이름끼리 합쳐서 실행하고,
//                            그 이름의 첫 코드 블록 바로 앞에 결과 창이 들어간다 (소제목은 붙이지 않음)
//   ```css demo=x hidden  → x 미리보기에만 쓰는 숨김 코드
//   ```css demo hidden    → 이름 없는 숨김 코드는 모든 미리보기에 같이 들어간다 (공통 배경 등)
//   <!-- demo:x -->        → x 미리보기를 이 자리에 넣기
import { visit } from 'unist-util-visit';

const LANGS = { html: 'html', css: 'css', js: 'js', javascript: 'js' };

function parseMeta(meta) {
	const opts = {};
	for (const token of (meta ?? '').trim().split(/\s+/)) {
		if (!token) continue;
		const [key, ...rest] = token.split('=');
		opts[key] = rest.length ? rest.join('=') : true;
	}
	return opts;
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const empty = () => ({ html: [], css: [], js: [] });

export default function remarkDemo() {
	return (tree) => {
		const shared = { hidden: empty(), libs: new Set(), height: undefined };
		const groups = new Map(); // 이름 → { code, hidden, libs, height, first }
		const remove = [];
		let found = false;

		const group = (name) => {
			if (!groups.has(name)) groups.set(name, { code: empty(), hidden: empty(), libs: new Set(), height: undefined, first: null });
			return groups.get(name);
		};

		visit(tree, 'code', (node, _index, parent) => {
			const opts = parseMeta(node.meta);
			const lang = LANGS[(node.lang ?? '').toLowerCase()];
			if (!opts.demo || !lang || !parent) return;

			found = true;
			const name = opts.demo === true ? '' : String(opts.demo);
			// 이름 없는 숨김 코드는 모든 미리보기 공통
			const target = name === '' && opts.hidden ? shared : group(name);

			if (opts.height) target.height = Number.parseInt(opts.height, 10) || undefined;
			if (opts.lib) String(opts.lib).split(',').forEach((l) => target.libs.add(l));

			if (opts.hidden) {
				target.hidden[lang].push(node.value);
				remove.push({ node, parent });
			} else {
				target.code[lang].push(node.value);
				if (!target.first) target.first = { node, parent };
				if (name !== '') (target.visible ??= []).push({ node, parent });
			}
		});

		if (!found) return;

		for (const { node, parent } of remove) {
			parent.children.splice(parent.children.indexOf(node), 1);
		}

		// 이름 붙은 미리보기의 코드 블록은 한 상자로 묶는다 → 화면에서 HTML·CSS·JS 탭으로 바뀐다 (site.ts)
		for (const [name, g] of groups) {
			if (name === '' || !g.visible?.length) continue;
			const { parent } = g.visible[0];
			if (g.visible.some((v) => v.parent !== parent)) continue;
			const wrapper = {
				type: 'codeTabs',
				data: { hName: 'div', hProperties: { className: ['code-tabs'] } },
				children: g.visible.map((v) => v.node),
			};
			const at = parent.children.indexOf(g.visible[0].node);
			for (const v of g.visible) parent.children.splice(parent.children.indexOf(v.node), 1);
			parent.children.splice(at, 0, wrapper);
			g.first = { node: wrapper, parent };
		}

		// 이름 붙은 미리보기가 없으면 예전처럼 기본 미리보기 하나
		if (!groups.size) group('');

		const join = (arr) => arr.join('\n\n');
		const demoNode = (g) => {
			const data = {
				html: join(g.code.html),
				css: join(g.code.css),
				js: join(g.code.js),
				hidden: {
					html: join([...shared.hidden.html, ...g.hidden.html]),
					css: join([...shared.hidden.css, ...g.hidden.css]),
					js: join([...shared.hidden.js, ...g.hidden.js]),
				},
				libs: [...new Set([...shared.libs, ...g.libs])],
				height: g.height ?? shared.height,
			};
			return { type: 'html', value: `<div class="demo" data-demo="${escapeAttr(JSON.stringify(data))}"></div>` };
		};
		const findSlot = (name) =>
			tree.children.findIndex((n) => {
				if (n.type !== 'html') return false;
				const m = n.value.trim().match(/^<!--\s*demo(?::(\S+))?\s*-->$/);
				return m && (m[1] ?? '') === name;
			});

		for (const [name, g] of groups) {
			const slot = findSlot(name);
			if (name === '') {
				const nodes = [{ type: 'heading', depth: 2, children: [{ type: 'text', value: '직접 해보기' }] }, demoNode(g)];
				if (slot === -1) tree.children.push(...nodes);
				else tree.children.splice(slot, 1, ...nodes);
			} else if (slot !== -1) {
				tree.children.splice(slot, 1, demoNode(g));
			} else if (g.first) {
				const siblings = g.first.parent.children;
				siblings.splice(siblings.indexOf(g.first.node), 0, demoNode(g));
			} else {
				tree.children.push(demoNode(g));
			}
		}
	};
}

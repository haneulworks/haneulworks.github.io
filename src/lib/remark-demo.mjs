// 코드 미리보기: 코드 블록 언어 뒤에 demo 를 붙이면, 그 코드들을 합쳐 실행한 결과 창이
// 글 맨 끝(또는 <!-- demo --> 자리)에 "직접 해보기" 소제목과 함께 한 번만 붙습니다. (글 하나에 미리보기 하나)
// 결과 창에서 "코드 수정"을 누르면 직접 고쳐 보며 바로 확인할 수 있습니다.
//
//   ```html demo          → 미리보기에 들어가는 코드 (html·css·js 끼리 합쳐서 실행)
//   ```html demo hidden   → 실행에만 쓰고 본문에는 안 보이는 코드 (예시용 더미 내용 등)
//   ```js demo height=400 → 결과 창 높이 고정 (기본은 내용 높이에 맞춤)
//   ```js demo lib=jquery → jQuery 불러오기
//   <!-- demo -->          → 미리보기를 글 끝이 아닌 이 자리에 넣기 (미리보기 뒤에 다른 내용을 둘 때)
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

export default function remarkDemo() {
	return (tree) => {
		const code = { html: [], css: [], js: [] };
		const hidden = { html: [], css: [], js: [] };
		const libs = new Set();
		const remove = [];
		let height;
		let found = false;

		visit(tree, 'code', (node, _index, parent) => {
			const opts = parseMeta(node.meta);
			const lang = LANGS[(node.lang ?? '').toLowerCase()];
			if (!opts.demo || !lang || !parent) return;

			found = true;
			if (opts.height) height = Number.parseInt(opts.height, 10) || undefined;
			if (opts.lib) String(opts.lib).split(',').forEach((l) => libs.add(l));

			if (opts.hidden) {
				hidden[lang].push(node.value);
				remove.push({ node, parent });
			} else {
				code[lang].push(node.value);
			}
		});

		if (!found) return;

		for (const { node, parent } of remove) {
			parent.children.splice(parent.children.indexOf(node), 1);
		}

		const join = (arr) => arr.join('\n\n');
		const data = {
			html: join(code.html),
			css: join(code.css),
			js: join(code.js),
			hidden: { html: join(hidden.html), css: join(hidden.css), js: join(hidden.js) },
			libs: [...libs],
			height,
		};

		const nodes = [
			{ type: 'heading', depth: 2, children: [{ type: 'text', value: '직접 해보기' }] },
			{ type: 'html', value: `<div class="demo" data-demo="${escapeAttr(JSON.stringify(data))}"></div>` },
		];
		// 본문에 <!-- demo --> 가 있으면 그 자리에, 없으면 글 맨 끝에
		const slot = tree.children.findIndex((n) => n.type === 'html' && /^<!--\s*demo\s*-->$/.test(n.value.trim()));
		if (slot === -1) tree.children.push(...nodes);
		else tree.children.splice(slot, 1, ...nodes);
	};
}

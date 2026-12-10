// 사이트 공통 동작: 다크 모드, 모바일 사이드바, 검색, 코드 복사, 코드 미리보기, 목차 강조, TOP 버튼
import { initDemos } from './demo';

interface SearchItem {
	title: string;
	url: string;
	description: string;
	category: string;
	tags: string[];
	date: string;
	text: string;
}

const LANG_LABEL: Record<string, string> = {
	js: 'JavaScript',
	javascript: 'JavaScript',
	ts: 'TypeScript',
	typescript: 'TypeScript',
	html: 'HTML',
	css: 'CSS',
	scss: 'SCSS',
	json: 'JSON',
	bash: 'Shell',
	sh: 'Shell',
	shell: 'Shell',
	powershell: 'PowerShell',
	yaml: 'YAML',
	md: 'Markdown',
	markdown: 'Markdown',
	php: 'PHP',
	vue: 'Vue',
	plaintext: 'Text',
	text: 'Text',
};

function initTheme() {
	document.querySelector('.theme-toggle')?.addEventListener('click', () => {
		const root = document.documentElement;
		const dark = root.dataset.theme !== 'dark';
		if (dark) root.dataset.theme = 'dark';
		else delete root.dataset.theme;
		localStorage.setItem('theme', dark ? 'dark' : 'light');
	});
}

function initSidebar() {
	const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
	const setOpen = (open: boolean) => {
		document.body.classList.toggle('sidebar-open', open);
		btn?.setAttribute('aria-expanded', String(open));
	};
	btn?.addEventListener('click', () => setOpen(!document.body.classList.contains('sidebar-open')));
	document.querySelector('[data-close-sidebar]')?.addEventListener('click', () => setOpen(false));
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') setOpen(false);
	});
}

function escapeHtml(s: string) {
	return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function highlight(text: string, words: string[]) {
	let html = escapeHtml(text);
	for (const w of words) {
		if (!w) continue;
		const re = new RegExp(escapeHtml(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
		html = html.replace(re, (m) => `<mark>${m}</mark>`);
	}
	return html;
}

function initSearch() {
	const wrap = document.querySelector<HTMLElement>('.search');
	const input = wrap?.querySelector<HTMLInputElement>('input');
	const box = wrap?.querySelector<HTMLElement>('.search-results');
	if (!wrap || !input || !box) return;

	let index: SearchItem[] | null = null;
	const load = async () => {
		if (!index) index = await fetch('/search.json').then((r) => r.json());
		return index!;
	};

	const close = () => {
		box.hidden = true;
		wrap.classList.remove('is-open');
	};

	// 모바일: 돋보기 아이콘 눌러서 검색창 펼치기
	wrap.querySelector('.search-box')?.addEventListener('click', () => {
		wrap.classList.add('is-open');
		input.focus();
	});

	input.addEventListener('focus', load, { once: true });
	input.addEventListener('input', async () => {
		const q = input.value.trim().toLowerCase();
		if (!q) {
			box.hidden = true;
			return;
		}
		const words = q.split(/\s+/);
		const items = (await load()).filter((item) => {
			const hay = [item.title, item.description, item.category, item.tags.join(' '), item.text].join(' ').toLowerCase();
			return words.every((w) => hay.includes(w));
		});
		box.innerHTML = items.length
			? items
					.slice(0, 10)
					.map(
						(item) =>
							`<a href="${item.url}" role="option"><strong>${highlight(item.title, words)}</strong><small>${escapeHtml(
								[item.category, item.date].filter(Boolean).join(' · '),
							)}</small></a>`,
					)
					.join('')
			: '<p class="search-empty">검색 결과가 없어요.</p>';
		box.hidden = false;
	});

	input.addEventListener('keydown', (e) => {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			box.querySelector<HTMLAnchorElement>('a')?.focus();
		}
	});
	box.addEventListener('keydown', (e) => {
		const links = [...box.querySelectorAll<HTMLAnchorElement>('a')];
		const i = links.indexOf(document.activeElement as HTMLAnchorElement);
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			links[Math.min(i + 1, links.length - 1)]?.focus();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (i <= 0) input.focus();
			else links[i - 1].focus();
		}
	});
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') {
			close();
			input.blur();
		}
		// "/" 키로 검색창 바로 이동
		if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
			e.preventDefault();
			wrap.classList.add('is-open');
			input.focus();
		}
	});
	document.addEventListener('click', (e) => {
		if (!wrap.contains(e.target as Node)) close();
	});
}

function initCodeBlocks() {
	document.querySelectorAll<HTMLPreElement>('.prose pre').forEach((pre) => {
		if (pre.parentElement?.classList.contains('code-block')) return;
		const lang = (pre.dataset.language ?? '').toLowerCase();

		// ```text 는 명령 실행 결과 — 복사 줄 없이 결과 상자로, 커밋 해시로 시작하는 줄은 해시에 색을 넣는다
		if (lang === 'text' || lang === 'plaintext') {
			const box = document.createElement('div');
			box.className = 'code-output';
			pre.replaceWith(box);
			box.appendChild(pre);
			const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
			pre.querySelectorAll<HTMLElement>('.line').forEach((line) => {
				const text = line.textContent ?? '';
				const [, hash = '', body = text] = text.match(/^([0-9a-f]{7,40})(\s.*)$/) ?? [];
				const [, main = body, note = ''] = body.match(/^(.*?)(\s+← .*)?$/s) ?? [];
				const html =
					(hash ? `<span class="out-hash">${hash}</span>` : '') +
					esc(main).replace(/HEAD@\{\d+\}/g, '<span class="out-ref">$&</span>') +
					(note ? `<span class="out-note">${esc(note)}</span>` : '');
				line.innerHTML = html;
			});
			return;
		}
		const block = document.createElement('div');
		block.className = 'code-block';
		block.innerHTML = `<div class="code-header"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="lang">${
			LANG_LABEL[lang] ?? lang.toUpperCase()
		}</span><button type="button" class="code-copy" aria-label="코드 복사">복사</button></div>`;
		pre.replaceWith(block);
		block.appendChild(pre);

		const btn = block.querySelector<HTMLButtonElement>('.code-copy')!;
		btn.addEventListener('click', async () => {
			await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
			btn.textContent = '복사됨';
			btn.classList.add('copied');
			setTimeout(() => {
				btn.textContent = '복사';
				btn.classList.remove('copied');
			}, 1500);
		});
	});
}

// 미리보기 여러 개인 글(remark-demo 의 demo=이름): 묶인 코드 블록을 HTML·CSS·JS 탭 하나로
let tabsUid = 0;
function initCodeTabs() {
	document.querySelectorAll<HTMLElement>('.prose .code-tabs').forEach((box) => {
		if (box.querySelector('.code-tabs-bar')) return;
		const blocks = [...box.querySelectorAll<HTMLElement>(':scope > .code-block')];
		if (!blocks.length) return;
		const id = `code-tabs-${++tabsUid}`;
		const bar = document.createElement('div');
		bar.className = 'code-tabs-bar';
		bar.innerHTML = `<div class="code-tabs-list" role="tablist" aria-label="코드">${blocks
			.map((b, i) => {
				const label = b.querySelector('.lang')?.textContent ?? '';
				return `<button type="button" role="tab" class="code-tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`;
			})
			.join('')}</div><button type="button" class="code-copy" aria-label="선택한 코드 복사">복사</button>`;
		box.prepend(bar);

		blocks.forEach((b, i) => {
			b.id = `${id}-panel-${i}`;
			b.setAttribute('role', 'tabpanel');
			b.setAttribute('aria-labelledby', `${id}-tab-${i}`);
			b.hidden = i !== 0;
		});

		const tabs = [...bar.querySelectorAll<HTMLButtonElement>('.code-tab')];
		const select = (n: number) => {
			tabs.forEach((t, i) => {
				t.setAttribute('aria-selected', String(i === n));
				t.tabIndex = i === n ? 0 : -1;
				blocks[i].hidden = i !== n;
			});
		};
		tabs.forEach((tab, i) => {
			tab.addEventListener('click', () => select(i));
			tab.addEventListener('keydown', (e) => {
				const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
				if (!dir) return;
				e.preventDefault();
				const next = (i + dir + tabs.length) % tabs.length;
				select(next);
				tabs[next].focus();
			});
		});

		const copy = bar.querySelector<HTMLButtonElement>('.code-copy')!;
		copy.addEventListener('click', async () => {
			const pre = blocks.find((b) => !b.hidden)?.querySelector('pre');
			if (!pre) return;
			await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
			copy.textContent = '복사됨';
			copy.classList.add('copied');
			setTimeout(() => {
				copy.textContent = '복사';
				copy.classList.remove('copied');
			}, 1500);
		});
	});
}

function initToc() {
	const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc] a')];
	if (!links.length) return;
	const targets = links
		.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
		.filter((el): el is HTMLElement => !!el);

	const update = () => {
		const offset = 100;
		let current = targets[0];
		for (const el of targets) {
			if (el.getBoundingClientRect().top - offset <= 0) current = el;
		}
		links.forEach((a) => a.classList.toggle('active', decodeURIComponent(a.hash.slice(1)) === current?.id));
	};
	let ticking = false;
	window.addEventListener(
		'scroll',
		() => {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(() => {
				ticking = false;
				update();
			});
		},
		{ passive: true },
	);
	update();
}

function initBackToTop() {
	const btn = document.querySelector<HTMLButtonElement>('.back-to-top');
	if (!btn) return;
	const update = () => btn.classList.toggle('is-show', window.scrollY > 400);
	window.addEventListener('scroll', update, { passive: true });
	update();
	btn.addEventListener('click', () => {
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
		document.querySelector<HTMLElement>('#main')?.focus({ preventScroll: true });
	});
}

export function initSite() {
	initTheme();
	initSidebar();
	initSearch();
	initCodeBlocks();
	initCodeTabs();
	initDemos();
	// 그라데이션 만들기 도구: 쓰는 글에서만 따로 불러온다
	if (document.querySelector('.prose .gradient-tool')) {
		import('./gradient-tool').then((m) => m.initGradientTools());
	}
	if (document.querySelector('.prose .icon-mask-tool')) {
		import('./icon-mask-tool').then((m) => m.initIconMaskTools());
	}
	initToc();
	initBackToTop();
}

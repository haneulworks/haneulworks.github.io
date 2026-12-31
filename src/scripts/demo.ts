// 코드 미리보기(데모): remark-demo.mjs 가 넣은 .demo 자리에 결과 창과 편집기를 만든다.
// 결과는 sandbox iframe 안에서 실행된다 (allow-same-origin 없음 → 블로그 페이지·쿠키에 접근 불가).

type Lang = 'html' | 'css' | 'js';

interface DemoData {
	html: string;
	css: string;
	js: string;
	hidden: Record<Lang, string>;
	libs: string[];
	height?: number;
}

const LABEL: Record<Lang, string> = { html: 'HTML', css: 'CSS', js: 'JS' };

// lib=이름 으로 불러오는 라이브러리 (여러 개는 lib=gsap,scrolltrigger 처럼 쉼표로)
const LIBS: Record<string, string[]> = {
	jquery: ['https://code.jquery.com/jquery-3.7.1.min.js'],
	swiper: ['https://cdn.jsdelivr.net/npm/swiper@14/swiper-bundle.min.css', 'https://cdn.jsdelivr.net/npm/swiper@14/swiper-bundle.min.js'],
	gsap: ['https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js'],
	scrolltrigger: ['https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js', 'https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js'],
	// Select2 는 jQuery 플러그인이라 jQuery 를 먼저 불러온다
	select2: [
		'https://code.jquery.com/jquery-3.7.1.min.js',
		'https://cdn.jsdelivr.net/npm/select2@4.2/dist/css/select2.min.css',
		'https://cdn.jsdelivr.net/npm/select2@4.2/dist/js/select2.min.js',
		'https://cdn.jsdelivr.net/npm/select2@4.2/dist/js/i18n/ko.js',
	],
	tomselect: ['https://cdn.jsdelivr.net/npm/tom-select@2.7/dist/css/tom-select.default.min.css', 'https://cdn.jsdelivr.net/npm/tom-select@2.7/dist/js/tom-select.complete.min.js'],
	choices: ['https://cdn.jsdelivr.net/npm/choices.js@11/public/assets/styles/choices.min.css', 'https://cdn.jsdelivr.net/npm/choices.js@11/public/assets/scripts/choices.min.js'],
};

// 결과 창 기본 스타일 — 블로그 테마와 상관없이 흰 배경, 블로그와 같은 Pretendard 글꼴
const FONT_CSS = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const BASE_CSS = `html{background:#fff;color:#222;color-scheme:light}body{margin:16px;font-family:'Pretendard Variable',Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;line-height:1.5}`;

// iframe 안: 높이·오류를 부모(블로그)에 알려준다
const BRIDGE = `(function(){
var send=function(m){m.__demo=1;parent.postMessage(m,'*')};
addEventListener('error',function(e){send({error:String(e.message||e)})});
addEventListener('unhandledrejection',function(e){send({error:String(e.reason)})});
var h=function(){send({height:Math.ceil(document.documentElement.getBoundingClientRect().height)})};
addEventListener('load',h);
if(window.ResizeObserver)new ResizeObserver(h).observe(document.documentElement);
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href^="#"]');
if(!a||e.defaultPrevented||a.getAttribute('href').length<2)return;
e.preventDefault();location.hash=a.getAttribute('href');
});
})();`;
// ↑ 마지막 click: srcdoc 문서는 주소 기준이 블로그 글이라 #링크를 누르면 창 안에 글 전체가 열린다 → 창 안에서만 이동

// 코드 안의 </script>, </style> 가 문서를 끊지 않게
const safe = (code: string, tag: 'script' | 'style') => code.replace(new RegExp(`</${tag}`, 'gi'), `<\\/${tag}`);

function buildDoc(d: DemoData, code: Record<Lang, string>) {
	const srcs = [...new Set(d.libs.flatMap((l) => LIBS[l.toLowerCase()] ?? []))];
	// 라이브러리 CSS 는 데모 CSS 보다 먼저 (데모에서 덮어쓸 수 있게)
	const libCss = srcs.filter((s) => s.endsWith('.css')).map((s) => `<link rel="stylesheet" href="${s}">`).join('');
	const libs = srcs.filter((s) => !s.endsWith('.css')).map((s) => `<script src="${s}"></script>`).join('');
	const script = (js: string) => (js.trim() ? `<script>${safe(js, 'script')}</script>` : '');
	return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>${BRIDGE}</script>
<link rel="stylesheet" href="${FONT_CSS}">
<style>${BASE_CSS}</style>
${libCss}
<style>${safe(d.hidden.css, 'style')}</style>
<style>${safe(code.css, 'style')}</style>
${libs}</head><body>
${d.hidden.html}
${code.html}
${script(d.hidden.js)}
${script(code.js)}
</body></html>`;
}

let uid = 0;

function initDemo(root: HTMLElement) {
	let data: DemoData;
	try {
		data = JSON.parse(root.dataset.demo ?? '');
	} catch {
		return;
	}
	const id = `demo-${++uid}`;
	const original: Record<Lang, string> = { html: data.html, css: data.css, js: data.js };
	const current = { ...original };
	const langs = (Object.keys(LABEL) as Lang[]).filter((l) => original[l].trim());

	root.innerHTML = `
<div class="demo-bar">
	<span class="demo-title">결과</span>
	<div class="demo-actions">
		<button type="button" class="demo-btn" data-act="rerun">다시 실행</button>
		<button type="button" class="demo-btn" data-act="reset" hidden>되돌리기</button>
		${langs.length ? `<button type="button" class="demo-btn demo-btn-edit" data-act="edit" aria-expanded="false" aria-controls="${id}-editor">코드 수정</button>` : ''}
	</div>
</div>
<div class="demo-editor" id="${id}-editor" hidden>
	<div class="demo-tabs" role="tablist" aria-label="편집할 코드">
		${langs
			.map(
				(l, i) =>
					`<button type="button" role="tab" class="demo-tab" id="${id}-tab-${l}" aria-controls="${id}-panel-${l}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-lang="${l}">${LABEL[l]}</button>`,
			)
			.join('')}
	</div>
	${langs
		.map(
			(l, i) =>
				`<div role="tabpanel" class="demo-panel" id="${id}-panel-${l}" aria-labelledby="${id}-tab-${l}"${i === 0 ? '' : ' hidden'}>
		<textarea class="demo-code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${LABEL[l]} 코드 편집" data-lang="${l}"></textarea>
	</div>`,
		)
		.join('')}
	<p class="demo-hint">고치면 바로 결과에 반영됩니다. Tab은 들여쓰기, Esc 다음 Tab은 편집기 밖으로 이동.</p>
</div>
<div class="demo-frame">
	<iframe title="코드 실행 결과" sandbox="allow-scripts allow-modals allow-forms" referrerpolicy="no-referrer"></iframe>
</div>
<p class="demo-error" role="status" hidden></p>`;

	const iframe = root.querySelector('iframe')!;
	const errorBox = root.querySelector<HTMLElement>('.demo-error')!;
	const editBtn = root.querySelector<HTMLButtonElement>('[data-act="edit"]');
	const resetBtn = root.querySelector<HTMLButtonElement>('[data-act="reset"]')!;
	const editor = root.querySelector<HTMLElement>('.demo-editor')!;
	const areas = [...root.querySelectorAll<HTMLTextAreaElement>('.demo-code')];

	if (data.height) iframe.style.height = `${data.height}px`;

	const run = () => {
		errorBox.hidden = true;
		errorBox.textContent = '';
		iframe.srcdoc = buildDoc(data, current);
	};

	// 높이 맞춤·오류 표시
	window.addEventListener('message', (e) => {
		if (e.source !== iframe.contentWindow || !e.data?.__demo) return;
		if (typeof e.data.height === 'number' && !data.height) {
			iframe.style.height = `${Math.min(Math.max(e.data.height, 60), 800)}px`;
		}
		if (e.data.error) {
			errorBox.textContent = `오류: ${e.data.error}`;
			errorBox.hidden = false;
		}
	});

	// 화면 근처에 왔을 때 처음 실행
	const io = new IntersectionObserver(
		(entries) => {
			if (entries.some((en) => en.isIntersecting)) {
				io.disconnect();
				run();
			}
		},
		{ rootMargin: '200px' },
	);
	io.observe(root);

	// 편집기
	areas.forEach((ta) => {
		const lang = ta.dataset.lang as Lang;
		ta.value = original[lang];
		let timer = 0;
		let escaped = false;
		ta.addEventListener('input', () => {
			current[lang] = ta.value;
			resetBtn.hidden = (Object.keys(original) as Lang[]).every((l) => current[l] === original[l]);
			clearTimeout(timer);
			timer = window.setTimeout(run, 400);
		});
		ta.addEventListener('keydown', (e) => {
			if (e.key === 'Escape') {
				escaped = true;
				return;
			}
			if (e.key === 'Tab' && !e.shiftKey && !escaped && !e.ctrlKey && !e.altKey && !e.metaKey) {
				e.preventDefault();
				// execCommand 를 쓰면 되돌리기(Ctrl+Z)가 유지된다
				if (!document.execCommand('insertText', false, '  ')) {
					const { selectionStart: s, selectionEnd: en } = ta;
					ta.setRangeText('  ', s, en, 'end');
					ta.dispatchEvent(new Event('input'));
				}
			}
			escaped = false;
		});
	});

	editBtn?.addEventListener('click', () => {
		const open = editor.hidden;
		editor.hidden = !open;
		editBtn.setAttribute('aria-expanded', String(open));
		editBtn.textContent = open ? '편집 닫기' : '코드 수정';
		root.classList.toggle('is-editing', open);
		if (open) root.querySelector<HTMLTextAreaElement>('.demo-panel:not([hidden]) textarea')?.focus();
	});

	resetBtn.addEventListener('click', () => {
		Object.assign(current, original);
		areas.forEach((ta) => (ta.value = original[ta.dataset.lang as Lang]));
		resetBtn.hidden = true;
		run();
	});

	root.querySelector('[data-act="rerun"]')!.addEventListener('click', run);

	// 탭 (←/→ 키로 이동)
	const tabs = [...root.querySelectorAll<HTMLButtonElement>('.demo-tab')];
	const select = (tab: HTMLButtonElement) => {
		tabs.forEach((t) => {
			const on = t === tab;
			t.setAttribute('aria-selected', String(on));
			t.tabIndex = on ? 0 : -1;
			root.querySelector<HTMLElement>(`#${t.getAttribute('aria-controls')}`)!.hidden = !on;
		});
	};
	tabs.forEach((tab, i) => {
		tab.addEventListener('click', () => select(tab));
		tab.addEventListener('keydown', (e) => {
			const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
			if (!dir) return;
			e.preventDefault();
			const next = tabs[(i + dir + tabs.length) % tabs.length];
			select(next);
			next.focus();
		});
	});
}

export function initDemos() {
	document.querySelectorAll<HTMLElement>('.prose .demo[data-demo]').forEach(initDemo);
}

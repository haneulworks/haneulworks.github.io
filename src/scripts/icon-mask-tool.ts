// SVG 아이콘 색 바꾸기 도구 — 본문에 <div class="icon-mask-tool"></div> 가 있는 글에서만 불러온다.
// 레이아웃·입력 스타일은 텍스트 그라데이션 도구(gt-*)와 같이 쓴다.

interface State {
	icon: number;
	color: string;
	darken: number; // hover 때 검정을 섞는 비율(%)
	size: number;
}

// 경로는 일부러 검정(fill 기본값)으로 둔다 — 마스크는 경로 색이 아니라 불투명한 부분만 본다.
const ICONS: { name: string; file: string; path: string }[] = [
	{
		name: '다운로드',
		file: 'icon-download.svg',
		path: 'M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1zM5 19a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1z',
	},
	{
		name: '하트',
		file: 'icon-heart.svg',
		path: 'M12 21l-1.4-1.3C5.4 15 2 11.9 2 8.1 2 5 4.4 2.5 7.5 2.5c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.5 5.5 5.6 0 3.8-3.4 6.9-8.6 11.6z',
	},
	{
		name: '별',
		file: 'icon-star.svg',
		path: 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z',
	},
	{
		name: '알림',
		file: 'icon-bell.svg',
		path: 'M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z',
	},
];

const PRESETS: { name: string; color: string }[] = [
	{ name: '와인', color: '#8c2f4b' },
	{ name: '포레스트', color: '#3f6b4f' },
	{ name: '인디고', color: '#5a55b0' },
	{ name: '테라코타', color: '#a24a2c' },
	{ name: '모브', color: '#8a5a83' },
	{ name: '슬레이트', color: '#4b5563' },
];

const HEX = /^#[0-9a-f]{6}$/i;

const svgUrl = (path: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}"/></svg>`)}")`;

function luminance(hex: string) {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
		return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrastOnWhite = (hex: string) => 1.05 / (luminance(hex) + 0.05);

// color-mix(in srgb, color, black p%) 와 같은 계산
function darken(hex: string, percent: number) {
	const k = 1 - percent / 100;
	return `#${[1, 3, 5]
		.map((i) => Math.round(Number.parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0'))
		.join('')}`;
}

const cssFor = (s: State) => {
	const hover = darken(s.color, s.darken);
	return `.btn-download::after {
  content: '';
  display: inline-block;
  width: ${s.size}px;
  height: ${s.size}px;
  background-color: ${s.color};
  mask: url('${ICONS[s.icon].file}') center / contain no-repeat;
}
@media (hover: hover) {
  .btn-download:hover::after {
    background-color: ${hover};
  }
}
@media (forced-colors: active) {
  .btn-download::after {
    forced-color-adjust: none;
    background-color: ButtonText;
  }
}`;
};

function initTool(root: HTMLElement) {
	const state: State = { icon: 0, color: PRESETS[0].color, darken: 15, size: 20 };

	root.innerHTML = `
<div class="gt-stage mt-stage">
	<div class="mt-demo">
		<div class="mt-state">
			<span class="mt-btn"><span>자료 다운로드</span><i class="mt-icon" data-role="base" aria-hidden="true"></i></span>
			<small>기본</small>
		</div>
		<div class="mt-state">
			<span class="mt-btn is-hover"><span>자료 다운로드</span><i class="mt-icon" data-role="hover" aria-hidden="true"></i></span>
			<small>hover</small>
		</div>
	</div>
	<div class="mt-set" aria-hidden="true">
		${ICONS.map((_, i) => `<i class="mt-icon mt-set-icon" data-i="${i}"></i>`).join('')}
	</div>
</div>
<div class="gt-panel">
	<div class="gt-row">
		<span class="gt-label" id="mt-icon-label">아이콘</span>
		<div class="gt-presets" role="group" aria-labelledby="mt-icon-label">
			${ICONS.map(
				(ic, i) =>
					`<button type="button" class="gt-preset mt-icon-btn" data-i="${i}" aria-pressed="${i === 0}"><i class="mt-icon" style="--mask:${svgUrl(ic.path).replace(/"/g, '&quot;')}" aria-hidden="true"></i>${ic.name}</button>`,
			).join('')}
		</div>
	</div>
	<div class="gt-row">
		<span class="gt-label" id="mt-preset-label">팔레트</span>
		<div class="gt-presets" role="group" aria-labelledby="mt-preset-label">
			${PRESETS.map(
				(p, i) =>
					`<button type="button" class="gt-preset mt-color-btn" data-i="${i}" aria-pressed="${i === 0}"><span class="gt-swatch" style="background:${p.color}" aria-hidden="true"></span>${p.name}</button>`,
			).join('')}
		</div>
	</div>
	<div class="gt-row mt-colors">
		<div class="gt-color">
			<span class="gt-label">아이콘 색</span>
			<div class="gt-color-field">
				<input type="color" class="gt-picker" aria-label="아이콘 색 고르기">
				<input type="text" class="gt-hex" maxlength="7" spellcheck="false" aria-label="아이콘 색 HEX 코드">
			</div>
			<span class="gt-contrast" data-k="base"></span>
		</div>
		<div class="gt-color">
			<span class="gt-label">hover 색 <output class="mt-hover-hex"></output></span>
			<div class="gt-color-field mt-hover-field">
				<span class="mt-hover-swatch" aria-hidden="true"></span>
				<input type="range" class="mt-darken" min="0" max="40" step="5" aria-label="hover 때 어둡게 하는 정도">
				<output class="mt-darken-val"></output>
			</div>
			<span class="gt-contrast" data-k="hover"></span>
		</div>
	</div>
	<div class="gt-row">
		<label class="gt-slider mt-size"><span class="gt-label">아이콘 크기 <output class="mt-size-val"></output></span><input type="range" class="mt-size-input" min="16" max="40" step="2"></label>
	</div>
</div>
<div class="gt-code">
	<div class="gt-code-head"><span>생성된 CSS</span><button type="button" class="gt-copy">복사</button></div>
	<pre><code class="mt-css" aria-describedby="mt-note"></code></pre>
	<p class="gt-note" id="mt-note">아이콘 파일 경로는 프로젝트에 맞게 바꾸세요. SVG 안의 경로 색은 아무 색이어도 됩니다. 아이콘은 글자가 아니라서 대비 기준이 3:1입니다.</p>
</div>`;

	const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel)!;
	const $$ = <T extends Element>(sel: string) => [...root.querySelectorAll<T>(sel)];
	const picker = $<HTMLInputElement>('.gt-picker');
	const hex = $<HTMLInputElement>('.gt-hex');
	const darkenInput = $<HTMLInputElement>('.mt-darken');
	const sizeInput = $<HTMLInputElement>('.mt-size-input');
	const code = $<HTMLElement>('.mt-css');

	$$<HTMLElement>('.mt-set-icon').forEach((el) => el.style.setProperty('--mask', svgUrl(ICONS[Number(el.dataset.i)].path)));

	const render = () => {
		const hover = darken(state.color, state.darken);
		const mask = svgUrl(ICONS[state.icon].path);
		root.style.setProperty('--mt-color', state.color);
		root.style.setProperty('--mt-hover', hover);
		root.style.setProperty('--mt-size', `${state.size}px`);
		$$<HTMLElement>('.mt-btn .mt-icon').forEach((el) => el.style.setProperty('--mask', mask));

		picker.value = state.color;
		if (document.activeElement !== hex) hex.value = state.color;
		hex.removeAttribute('aria-invalid');
		darkenInput.value = String(state.darken);
		$<HTMLOutputElement>('.mt-darken-val').textContent = `${state.darken}%`;
		$<HTMLOutputElement>('.mt-hover-hex').textContent = hover;
		sizeInput.value = String(state.size);
		$<HTMLOutputElement>('.mt-size-val').textContent = `${state.size}px`;

		for (const [k, c] of [['base', state.color], ['hover', hover]] as const) {
			const el = $<HTMLElement>(`.gt-contrast[data-k="${k}"]`);
			const ratio = contrastOnWhite(c);
			const ok = ratio >= 3;
			el.textContent = `흰 배경 대비 ${ratio.toFixed(2)}:1 · ${ok ? '통과' : '3:1 미달'}`;
			el.classList.toggle('is-fail', !ok);
		}

		$$<HTMLButtonElement>('.mt-icon-btn').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === state.icon)));
		$$<HTMLButtonElement>('.mt-color-btn').forEach((b) =>
			b.setAttribute('aria-pressed', String(PRESETS[Number(b.dataset.i)].color === state.color)),
		);
		code.textContent = cssFor(state);
	};

	$$<HTMLButtonElement>('.mt-icon-btn').forEach((b) =>
		b.addEventListener('click', () => {
			state.icon = Number(b.dataset.i);
			render();
		}),
	);
	$$<HTMLButtonElement>('.mt-color-btn').forEach((b) =>
		b.addEventListener('click', () => {
			state.color = PRESETS[Number(b.dataset.i)].color;
			render();
		}),
	);
	picker.addEventListener('input', () => {
		state.color = picker.value;
		render();
	});
	hex.addEventListener('input', () => {
		let v = hex.value.trim();
		if (v && !v.startsWith('#')) v = `#${v}`;
		if (HEX.test(v)) {
			state.color = v.toLowerCase();
			render();
		} else {
			hex.setAttribute('aria-invalid', 'true');
		}
	});
	hex.addEventListener('blur', render);
	darkenInput.addEventListener('input', () => {
		state.darken = Number(darkenInput.value);
		render();
	});
	sizeInput.addEventListener('input', () => {
		state.size = Number(sizeInput.value);
		render();
	});

	const copy = $<HTMLButtonElement>('.gt-copy');
	copy.addEventListener('click', async () => {
		await navigator.clipboard.writeText(cssFor(state));
		copy.textContent = '복사됨';
		setTimeout(() => (copy.textContent = '복사'), 1500);
	});

	render();
}

export function initIconMaskTools() {
	document.querySelectorAll<HTMLElement>('.prose .icon-mask-tool').forEach(initTool);
}

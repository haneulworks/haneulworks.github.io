// 텍스트 그라데이션 만들기 도구 — 본문에 <div class="gradient-tool"></div> 가 있는 글에서만 불러온다.

interface State {
	from: string;
	to: string;
	angle: number;
	text: string;
	size: number;
}

const PRESETS: { name: string; from: string; to: string }[] = [
	{ name: '더스크', from: '#5a55b0', to: '#a8508f' },
	{ name: '플럼 로즈', from: '#6d4c8d', to: '#b0517a' },
	{ name: '와인 코랄', from: '#8c2f4b', to: '#c0503c' },
	{ name: '테라코타', from: '#a24a2c', to: '#b0476a' },
	{ name: '포레스트 골드', from: '#3f6b4f', to: '#8a6d1f' },
	{ name: '모브 피치', from: '#8a5a83', to: '#b55d4c' },
];

const HEX = /^#[0-9a-f]{6}$/i;

function luminance(hex: string) {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
		return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
// 흰 배경(#fff) 대비
const contrastOnWhite = (hex: string) => 1.05 / (luminance(hex) + 0.05);

const cssFor = (s: State) => `.text-gradient {
  width: fit-content;
  background: linear-gradient(${s.angle}deg, ${s.from}, ${s.to});
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`;

function initTool(root: HTMLElement) {
	const state: State = { from: PRESETS[0].from, to: PRESETS[0].to, angle: 90, text: '텍스트 그라데이션', size: 44 };

	root.innerHTML = `
<div class="gt-stage" aria-live="off"><span class="gt-text"></span></div>
<div class="gt-panel">
	<div class="gt-row">
		<span class="gt-label" id="gt-preset-label">팔레트</span>
		<div class="gt-presets" role="group" aria-labelledby="gt-preset-label">
			${PRESETS.map(
				(p, i) =>
					`<button type="button" class="gt-preset" data-i="${i}" aria-pressed="${i === 0}" style="--a:${p.from};--b:${p.to}"><span class="gt-swatch" aria-hidden="true"></span>${p.name}</button>`,
			).join('')}
		</div>
	</div>
	<div class="gt-row gt-colors">
		${(['from', 'to'] as const)
			.map(
				(k) => `
		<div class="gt-color">
			<span class="gt-label">${k === 'from' ? '시작 색' : '끝 색'}</span>
			<div class="gt-color-field">
				<input type="color" class="gt-picker" data-k="${k}" aria-label="${k === 'from' ? '시작 색' : '끝 색'} 고르기">
				<input type="text" class="gt-hex" data-k="${k}" maxlength="7" spellcheck="false" aria-label="${k === 'from' ? '시작 색' : '끝 색'} HEX 코드">
			</div>
			<span class="gt-contrast" data-k="${k}"></span>
		</div>`,
			)
			.join('<button type="button" class="gt-swap" aria-label="시작 색과 끝 색 바꾸기" title="색 바꾸기">⇄</button>')}
	</div>
	<div class="gt-row gt-sliders">
		<label class="gt-slider"><span class="gt-label">각도 <output class="gt-angle-val"></output></span><input type="range" class="gt-angle" min="0" max="360" step="5"></label>
		<label class="gt-slider"><span class="gt-label">글자 크기 <output class="gt-size-val"></output></span><input type="range" class="gt-size" min="20" max="72" step="2"></label>
		<label class="gt-slider gt-text-field"><span class="gt-label">문구</span><input type="text" class="gt-text-input" maxlength="40"></label>
	</div>
</div>
<div class="gt-code">
	<div class="gt-code-head"><span>생성된 CSS</span><button type="button" class="gt-copy">복사</button></div>
	<pre><code class="gt-css" aria-describedby="gt-note"></code></pre>
	<p class="gt-note" id="gt-note">코드에는 그라데이션만 들어갑니다. 글자 크기와 문구는 미리보기용이라 빠져 있으니, 쓰는 곳에 맞게 따로 지정하세요.</p>
</div>`;

	const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel)!;
	const $$ = <T extends Element>(sel: string) => [...root.querySelectorAll<T>(sel)];
	const text = $<HTMLElement>('.gt-text');
	const code = $<HTMLElement>('.gt-css');
	const angle = $<HTMLInputElement>('.gt-angle');
	const size = $<HTMLInputElement>('.gt-size');
	const textInput = $<HTMLInputElement>('.gt-text-input');

	const render = () => {
		text.textContent = state.text || ' ';
		text.style.backgroundImage = `linear-gradient(${state.angle}deg, ${state.from}, ${state.to})`;
		text.style.fontSize = `${state.size}px`;
		$$<HTMLInputElement>('.gt-picker').forEach((el) => (el.value = state[el.dataset.k as 'from' | 'to']));
		$$<HTMLInputElement>('.gt-hex').forEach((el) => {
			if (document.activeElement !== el) el.value = state[el.dataset.k as 'from' | 'to'];
			el.removeAttribute('aria-invalid');
		});
		$$<HTMLElement>('.gt-contrast').forEach((el) => {
			const ratio = contrastOnWhite(state[el.dataset.k as 'from' | 'to']);
			const ok = ratio >= 4.5;
			el.textContent = `흰 배경 대비 ${ratio.toFixed(2)}:1 · ${ok ? '통과' : '4.5:1 미달'}`;
			el.classList.toggle('is-fail', !ok);
		});
		angle.value = String(state.angle);
		$<HTMLOutputElement>('.gt-angle-val').textContent = `${state.angle}°`;
		size.value = String(state.size);
		$<HTMLOutputElement>('.gt-size-val').textContent = `${state.size}px`;
		code.textContent = cssFor(state);
		$$<HTMLButtonElement>('.gt-preset').forEach((b) => {
			const p = PRESETS[Number(b.dataset.i)];
			b.setAttribute('aria-pressed', String(p.from === state.from && p.to === state.to));
		});
	};

	textInput.value = state.text;

	$$<HTMLButtonElement>('.gt-preset').forEach((b) =>
		b.addEventListener('click', () => {
			const p = PRESETS[Number(b.dataset.i)];
			state.from = p.from;
			state.to = p.to;
			render();
		}),
	);
	$$<HTMLInputElement>('.gt-picker').forEach((el) =>
		el.addEventListener('input', () => {
			state[el.dataset.k as 'from' | 'to'] = el.value;
			render();
		}),
	);
	$$<HTMLInputElement>('.gt-hex').forEach((el) => {
		el.addEventListener('input', () => {
			let v = el.value.trim();
			if (v && !v.startsWith('#')) v = `#${v}`;
			if (HEX.test(v)) {
				state[el.dataset.k as 'from' | 'to'] = v.toLowerCase();
				render();
			} else {
				el.setAttribute('aria-invalid', 'true');
			}
		});
		el.addEventListener('blur', render); // 잘못 입력한 채로 나가면 현재 색으로 되돌림
	});
	$<HTMLButtonElement>('.gt-swap').addEventListener('click', () => {
		[state.from, state.to] = [state.to, state.from];
		render();
	});
	angle.addEventListener('input', () => {
		state.angle = Number(angle.value);
		render();
	});
	size.addEventListener('input', () => {
		state.size = Number(size.value);
		render();
	});
	textInput.addEventListener('input', () => {
		state.text = textInput.value;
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

export function initGradientTools() {
	document.querySelectorAll<HTMLElement>('.prose .gradient-tool').forEach(initTool);
}

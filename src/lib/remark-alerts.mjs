// 알림 박스: 인용문 첫 줄에 [!TIP] / [!INFO] / [!WARNING] / [!DANGER] 를 쓰면 색 박스로 바뀝니다.
//
//   > [!TIP]
//   > 이렇게 쓰면 팁 박스가 됩니다.
import { visit } from 'unist-util-visit';

const TYPES = {
	TIP: { cls: 'tip', label: '팁' },
	NOTE: { cls: 'info', label: '참고' },
	INFO: { cls: 'info', label: '참고' },
	WARNING: { cls: 'warning', label: '주의' },
	CAUTION: { cls: 'warning', label: '주의' },
	DANGER: { cls: 'danger', label: '위험' },
};

export default function remarkAlerts() {
	return (tree) => {
		visit(tree, 'blockquote', (node) => {
			const first = node.children[0];
			if (first?.type !== 'paragraph') return;
			const text = first.children[0];
			if (text?.type !== 'text') return;

			const match = text.value.match(/^\[!(\w+)\]\s*/);
			const type = match && TYPES[match[1].toUpperCase()];
			if (!type) return;

			// 마커 제거 (마커만 있던 줄이면 문단째 제거)
			text.value = text.value.slice(match[0].length);
			if (!text.value && first.children.length === 1) node.children.shift();
			else if (!text.value) first.children.shift();

			node.data = {
				...node.data,
				hName: 'aside',
				hProperties: { className: ['alert', `alert-${type.cls}`], role: 'note' },
			};
			node.children.unshift({
				type: 'paragraph',
				data: { hName: 'span', hProperties: { className: ['alert-title'] } },
				children: [{ type: 'text', value: type.label }],
			});
		});
	};
}

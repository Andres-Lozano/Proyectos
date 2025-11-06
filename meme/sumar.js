// sumar.js
// Lógica mínima para sumar dos números desde la UI

document.addEventListener('DOMContentLoaded', () => {
	const n1 = document.getElementById('num1');
	const n2 = document.getElementById('num2');
	const btn = document.getElementById('sumarBtn');
	const result = document.getElementById('result');

	function showMessage(text, ok = true) {
		result.textContent = text;
		result.className = ok ? 'ok' : 'error';
	}

	btn.addEventListener('click', () => {
		const v1 = n1.value;
		const v2 = n2.value;

		if (v1 === '' || v2 === '') {
			showMessage('Por favor introduce ambos números.', false);
			return;
		}

		const a = Number(v1);
		const b = Number(v2);

		if (!isFinite(a) || !isFinite(b)) {
			showMessage('Entrada inválida. Usa valores numéricos.', false);
			return;
		}

	        // Mostrar siempre "hello word" en lugar de la suma
	        showMessage('hello word', true);
	});
});


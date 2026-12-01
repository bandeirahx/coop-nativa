import { copyFileSync, existsSync } from 'node:fs';

const copias = [
	// Heroes (1920px)
	{ src: 'static/images/novas/heroes/argila.webp', dst: 'static/images/novas/heroes/cooperados.webp' },
	{ src: 'static/images/novas/heroes/colmeia.webp', dst: 'static/images/novas/heroes/compras.webp' },
	{ src: 'static/images/novas/heroes/aneis-arvore.webp', dst: 'static/images/novas/heroes/estoque.webp' },
	{ src: 'static/images/novas/heroes/folhagem.webp', dst: 'static/images/novas/heroes/comercializacao.webp' },
	{ src: 'static/images/novas/heroes/madeira-verde.webp', dst: 'static/images/novas/heroes/login.webp' },
	{ src: 'static/images/novas/heroes/folha-verde.webp', dst: 'static/images/novas/heroes/landing.webp' },
	{ src: 'static/images/novas/heroes/folha-verde.webp', dst: 'static/images/novas/heroes/muda.webp' },

	// Cards (800px)
	{ src: 'static/images/novas/cards/argila.webp', dst: 'static/images/novas/cards/cooperados.webp' },
	{ src: 'static/images/novas/cards/colmeia.webp', dst: 'static/images/novas/cards/compras.webp' },
	{ src: 'static/images/novas/cards/aneis-arvore.webp', dst: 'static/images/novas/cards/estoque.webp' },
	{ src: 'static/images/novas/cards/folhagem.webp', dst: 'static/images/novas/cards/comercializacao.webp' },
	{ src: 'static/images/novas/cards/madeira-verde.webp', dst: 'static/images/novas/cards/login.webp' },
	{ src: 'static/images/novas/cards/folha-verde.webp', dst: 'static/images/novas/cards/landing.webp' },
	{ src: 'static/images/novas/cards/folha-verde.webp', dst: 'static/images/novas/cards/muda.webp' },
];

for (const { src, dst } of copias) {
	if (!existsSync(src)) {
		console.log(`❌ Origem não encontrada: ${src}`);
		continue;
	}
	copyFileSync(src, dst);
	console.log(`✅ ${dst}`);
}

console.log('\nCópias concluídas!');

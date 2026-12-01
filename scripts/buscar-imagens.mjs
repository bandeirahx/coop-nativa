/**
 * Busca fotografias em bibliotecas públicas de imagens (Pexels) e lista
 * candidatas para uso no projeto. Não baixa nada: apenas lista id, alt e URL.
 *
 *   node scripts/buscar-imagens.mjs "colheita" "grãos armazenados"
 */
const termos = process.argv.slice(2).length
	? process.argv.slice(2)
	: ['farmer field', 'grain silo', 'vegetable market stall'];

const extrair = (html) => {
	const itens = [];
	const urls = [...html.matchAll(/https:\/\/images\.pexels\.com\/photos\/(\d+)\/pexels-photo-\d+\/[^"'?\\]+/g)];
	const alts = [...html.matchAll(/"alt":"([^"]{10,120})"/g)].map((m) => m[1]);
	const ids = [...html.matchAll(/"id":(\d{5,10})/g)].map((m) => m[1]);
	urls.forEach((m, i) => {
		itens.push({ id: m[1], url: m[0], alt: alts[i] ?? ids[i] ?? '' });
	});
	return itens;
};

for (const termo of termos) {
	const alvo = `https://www.pexels.com/search/${encodeURIComponent(termo)}/`;
	const resposta = await fetch(alvo, { headers: { 'user-agent': 'Mozilla/5.0' } });
	const html = await resposta.text();
	const itens = extrair(html);
	const unicos = [];
	const vistos = new Set();
	for (const i of itens) {
		if (vistos.has(i.id)) continue;
		vistos.add(i.id);
		unicos.push(i);
	}
	console.log(`\n### ${termo} (${resposta.status}, ${unicos.length} candidatas)`);
	for (const i of unicos.slice(0, 14)) console.log(`- ${i.id} | ${i.alt} | ${i.url}`);
}

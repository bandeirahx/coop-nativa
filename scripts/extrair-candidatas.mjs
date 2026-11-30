/**
 * Extrai candidatas de fotos do HTML salvo de uma busca do Pexels.
 *
 *   node scripts/extrair-candidatas.mjs <arquivo1> [arquivo2 ...]
 *
 * Os arquivos são o conteúdo HTML devolvido por uma busca web em
 * https://www.pexels.com/search/<termo>/ . Saída: id, dimensões, tom
 * estimado pelas cores dominantes e descrição da foto.
 */
import { readFile } from 'node:fs/promises';

const luminancia = (hex) => {
	const v = hex.replace('#', '');
	const r = parseInt(v.slice(0, 2), 16);
	const g = parseInt(v.slice(2, 4), 16);
	const b = parseInt(v.slice(4, 6), 16);
	return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

for (const arquivo of process.argv.slice(2)) {
	const bruto = await readFile(arquivo, 'utf8');
	// o JSON do __NEXT_DATA__ vem com aspas escapadas; normaliza para varrer
	const html = bruto.replace(/\\/g, '');
	const re = /"id":"?(\d{4,10})"?,"type":"photo"[^]*?"width":(\d+),"height":(\d+)[^]*?"alt":"([^"]*)","colors":(\[[^\]]*\])/g;
	const vistos = new Set();
	let m;
	console.log(`\n=== ${arquivo.split(/[\\/]/).pop()} ===`);
	while ((m = re.exec(html))) {
		const [, id, w, h, alt, cores] = m;
		if (vistos.has(id)) continue;
		vistos.add(id);
		let media = 0.5;
		try {
			const lista = JSON.parse(cores);
			media = lista.reduce((s, c) => s + luminancia(c), 0) / lista.length;
		} catch {}
		const tom = media < 0.4 ? 'ESCURA' : media > 0.58 ? 'CLARA' : 'MEDIA ';
		console.log(`${id} | ${w}x${h} | ${tom} ${media.toFixed(2)} | ${alt.slice(0, 95)}`);
	}
}

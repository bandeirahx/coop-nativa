/**
 * Analisa o contraste de todas as fotografias do projeto.
 *
 * Para cada imagem calcula a luminância média (Rec. 709), os percentis P10 e P90
 * e classifica a foto como CLARA, MÉDIA ou ESCURA. A classificação orienta a
 * escolha do texto sobre a imagem:
 *
 *   ESCURA  -> texto claro  (areia/branco) + overlay escuro leve
 *   CLARA   -> texto escuro (marrom-escuro) + overlay claro ou nenhum
 *
 * Uso: node scripts/analisar-contraste.mjs [--md]
 *   --md  grava static/images/RELATORIO_CONTRASTE.md
 */
import sharp from 'sharp';
import { readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..', 'static', 'images');
const extensoes = new Set(['.webp', '.jpg', '.jpeg', '.png']);

async function listar(dir) {
	const itens = await readdir(dir, { withFileTypes: true });
	const arquivos = [];
	for (const item of itens) {
		const completo = path.join(dir, item.name);
		if (item.isDirectory()) arquivos.push(...(await listar(completo)));
		else if (extensoes.has(path.extname(item.name).toLowerCase())) arquivos.push(completo);
	}
	return arquivos;
}

/** Luminância relativa (Rec. 709) média, p10 e p90 em escala 0–100. */
async function luminancia(arquivo) {
	const { data, info } = await sharp(arquivo)
		.resize({ width: 96, height: 96, fit: 'inside', withoutEnlargement: true })
		.removeAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true });
	const tons = [];
	for (let i = 0; i < data.length; i += info.channels) {
		const r = data[i];
		const g = data[i + 1];
		const b = data[i + 2];
		tons.push(0.2126 * r + 0.7152 * g + 0.0722 * b);
	}
	tons.sort((a, b) => a - b);
	const perc = (p) => tons[Math.min(tons.length - 1, Math.floor((p / 100) * tons.length))];
	const media = tons.reduce((soma, v) => soma + v, 0) / tons.length;
	return { media, p10: perc(10), p90: perc(90) };
}

function classificar(media) {
	if (media < 96) return { classe: 'ESCURA', texto: 'claro', overlay: 'escuro' };
	if (media < 150) return { classe: 'MÉDIA', texto: 'claro', overlay: 'escuro' };
	return { classe: 'CLARA', texto: 'escuro', overlay: 'claro' };
}

const arquivos = (await listar(raiz)).sort();
const linhas = [];
let claro = 0;
let escuro = 0;

for (const arquivo of arquivos) {
	const rel = path.relative(raiz, arquivo).replaceAll('\\', '/');
	const { media, p10, p90 } = await luminancia(arquivo);
	const { classe, texto, overlay } = classificar(media);
	if (classe === 'CLARA') claro++;
	else escuro++;
	linhas.push({ rel, media, p10, p90, classe, texto, overlay });
}

linhas.sort((a, b) => a.media - b.media);

const tabela = linhas
	.map(
		(l) =>
			`| ${l.rel} | ${l.media.toFixed(0)} | ${l.p10.toFixed(0)} | ${l.p90.toFixed(0)} | ${l.classe} | texto ${l.texto} | overlay ${l.overlay} |`
	)
	.join('\n');

const cabecalho = `| Arquivo | Luminância | P10 | P90 | Classe | Texto sugerido | Overlay sugerido |
|---|---|---|---|---|---|---|
`;

const md = `# Relatório de contraste das imagens — Nativa Coop

Gerado por \`scripts/analisar-contraste.mjs\`.

Critério: luminância média (Rec. 709, 0–100).
Menor que 96 → ESCURA · 96 a 149 → MÉDIA · 150 ou mais → CLARA.

**Totais: ${claro} claras · ${escuro} escuras/médias · ${linhas.length} imagens**

${cabecalho}${tabela}
`;

console.log(md);

if (process.argv.includes('--md')) {
	const destino = path.join(raiz, 'RELATORIO_CONTRASTE.md');
	await writeFile(destino, md, 'utf8');
	console.log(`\nGravado: ${path.relative(process.cwd(), destino)}`);
}

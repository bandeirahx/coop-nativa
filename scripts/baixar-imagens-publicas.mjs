/**
 * Baixa fotografias novas de bibliotecas públicas de imagens (Pexels — licença
 * livre para uso comercial) e gera as variantes usadas na interface.
 *
 *   node scripts/baixar-imagens-publicas.mjs           baixa e converte tudo
 *   node scripts/baixar-imagens-publicas.mjs --so-converter  só converte
 *
 * Saída:
 *   static/images/novas/raw/<nome>.jpg   (original, largura 2400px)
 *   static/images/novas/heroes/<nome>.webp (1920px, fundos e banners)
 *   static/images/novas/cards/<nome>.webp  (800px, cards e galerias)
 */
import sharp from 'sharp';
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..', 'static', 'images', 'novas');
const raw = path.join(raiz, 'raw');
const heroes = path.join(raiz, 'heroes');
const cards = path.join(raiz, 'cards');

/** nome -> foto do Pexels (id) */
const fotos = [
	{ nome: 'produtor-campo', id: 28753124, busca: 'farmer portrait', uso: 'Hero do módulo Cooperados' },
	{ nome: 'graos-saco', id: 9854639, busca: 'agricultural seeds hand', uso: 'Hero do módulo Compras (insumos)' },
	{ nome: 'armazem-graos', id: 40958790, busca: 'grain warehouse sacks', uso: 'Hero do módulo Estoque' },
	{ nome: 'feira-verduras', id: 17160606, busca: 'vegetable market crates', uso: 'Hero do módulo Comercialização' },
	{ nome: 'lavoura-entardecer', id: 33786603, busca: 'aerial crop field', uso: 'Hero da landing' },
	{ nome: 'galpao-sacos', id: 12293641, busca: 'grain warehouse sacks', uso: 'Hero do login (foto escura)' },
	{ nome: 'maos-terra', id: 15182672, busca: 'agricultural seeds hand', uso: 'Área do produtor / "como participar"' },
	{ nome: 'graos-feira', id: 17555574, busca: 'grain warehouse sacks', uso: 'Galeria de texturas' },
	{ nome: 'caixotes-legumes', id: 12532621, busca: 'vegetable market crates', uso: 'Galeria de texturas' },
	{ nome: 'graos-arroz', id: 164504, busca: 'agricultural seeds hand', uso: 'Galeria de texturas' },
	{ nome: 'peneira-sementes', id: 11722629, busca: 'agricultural seeds hand', uso: 'Galeria de texturas' },
	{ nome: 'estufa-linhas', id: 16678080, busca: 'greenhouse seedlings rows', uso: 'Imagem clara (fundo com texto escuro)' },
	{ nome: 'lavoura-aerea', id: 32047262, busca: 'aerial crop field', uso: 'Imagem clara (fundo com texto escuro)' }
];

const existe = async (arquivo) => {
	try {
		await access(arquivo);
		return true;
	} catch {
		return false;
	}
};

const url = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;

for (const dir of [raw, heroes, cards]) await mkdir(dir, { recursive: true });

if (!process.argv.includes('--so-converter')) {
	for (const f of fotos) {
		const destino = path.join(raw, `${f.nome}.jpg`);
		if (await existe(destino)) {
			console.log(`= ${f.nome}.jpg já existe`);
			continue;
		}
		const resposta = await fetch(url(f.id), { headers: { 'user-agent': 'Mozilla/5.0' } });
		if (!resposta.ok) throw new Error(`${f.id}: HTTP ${resposta.status}`);
		const buffer = Buffer.from(await resposta.arrayBuffer());
		await writeFile(destino, buffer);
		console.log(`+ ${f.nome}.jpg (${Math.round(buffer.length / 1024)}KB, foto ${f.id})`);
	}
}

for (const f of fotos) {
	const origem = path.join(raw, `${f.nome}.jpg`);
	if (!(await existe(origem))) {
		console.log(`! ${f.nome}: original ausente, pulando`);
		continue;
	}
	const base = sharp(origem).rotate();
	await base.clone().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(heroes, `${f.nome}.webp`));
	await base.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(cards, `${f.nome}.webp`));
	console.log(`~ ${f.nome}: heroes/ + cards/`);
}

// Atualiza os créditos com as fotos novas
const credits = path.resolve(import.meta.dirname, '..', 'static', 'images', 'CREDITS.md');
let atual = '';
try {
	atual = await readFile(credits, 'utf8');
} catch {}
const novas = fotos
	.filter((f) => !atual.includes(`pexels-photo-${f.id}`))
	.map((f) => `| \`${f.nome}.webp\` | ${f.uso} | Pexels (foto ${f.id}) | https://www.pexels.com/photo/${f.id}/ |`);
if (novas.length) {
	const linha = `| Arquivo | Uso | Autoria | Fonte |`;
	const fim = atual.trimEnd();
	await writeFile(credits, `${fim}\n\n### Fotos públicas adicionadas (Pexels License)\n\n${linha}\n|---|---|---|---|\n${novas.join('\n')}\n`, 'utf8');
	console.log(`\nCréditos: +${novas.length} fotos em static/images/CREDITS.md`);
}

import sharp from 'sharp';
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const rawDir = 'static/images/novas/raw';
const heroDir = 'static/images/novas/heroes';
const cardDir = 'static/images/novas/cards';

mkdirSync(heroDir, { recursive: true });
mkdirSync(cardDir, { recursive: true });

// Mapeamento: nome base → arquivo Pexels baixado
const mapeamento = {
	penas: 'pexels-raul-mex-2159043921-36709960.jpg',
	'folha-verde': 'pexels-lexie-blessing-327098-18827180.jpg',
	argila: 'pexels-roy-photos-160702-12103291.jpg',
	colmeia: 'pexels-hejpetrpepa-pepa-927919250-20012002.jpg',
	'veias-folha': 'pexels-kaiya-inouye-559644190-33527424.jpg',
	folhagem: 'pexels-nikitapishchugin-31742956.jpg',
	pelagem: 'pexels-oficialwallace-29878485.jpg',
	areia: 'pexels-chabraoui-el-hachemi-485483762-39810673.jpg',
	'aneis-arvore': 'pexels-wal_-172619-2156618639-37308882.jpg',
	'madeira-verde': 'pexels-jorgeural-5633679.jpg'
};

async function converter() {
	for (const [nome, arquivo] of Object.entries(mapeamento)) {
		const origem = join(rawDir, arquivo);
		if (!existsSync(origem)) {
			console.log(`❌ Não encontrado: ${origem}`);
			continue;
		}

		// Hero: largura máxima 1920px, qualidade 78
		await sharp(origem)
			.resize(1920, null, { withoutEnlargement: true })
			.webp({ quality: 78 })
			.toFile(join(heroDir, `${nome}.webp`));

		// Card: largura máxima 800px, qualidade 78
		await sharp(origem)
			.resize(800, null, { withoutEnlargement: true })
			.webp({ quality: 78 })
			.toFile(join(cardDir, `${nome}.webp`));

		console.log(`✅ ${nome}: hero + card convertidos`);
	}

	console.log('\nConversão concluída!');
}

converter().catch(console.error);

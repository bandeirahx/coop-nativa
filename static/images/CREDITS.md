# Créditos de imagens — Nativa Coop

**Regra:** a aplicação usa exclusivamente fotografias com licença livre para uso
comercial (Unsplash, Pexels, Pixabay). Nenhuma foto foi substituída por gradiente,
padrão CSS ou SVG decorativo.

## Originais — fornecidos pelo usuário (mantidos em `static/images/novas/raw/`)

Os 10 JPGs originais abaixo de 800 px foram mantidos para referência, mas precisam
ser substituídos pelas versões do Pexels listadas na seção "Novas imagens".

| Arquivo | Conteúdo | Dimensões | Problema |
|---------|----------|-----------|----------|
| `argila.jpg` | Solo de argila avermelhada | 525 × 350 | Abaixo de 800 px |
| `colmeia.jpg` | Colmeia de mel em close-up | 515 × 388 | Abaixo de 800 px |
| `aneis-arvore.jpg` | Anéis de crescimento de tronco | 547 × 365 | Abaixo de 800 px |
| `folhagem.jpg` | Folhagem verde em close-up | 624 × 350 | Abaixo de 800 px |
| `madeira-verde.jpg` | Madeira com veios e musgo | 678 × 452 | Abaixo de 800 px |
| `veias-folha.jpg` | Veias de folha em tons ocre | 515 × 388 | Abaixo de 800 px |
| `folha-verde.jpg` | Folha verde com veias definidas | 365 × 547 | Abaixo de 800 px |
| `penas.jpg` | Penas de ave | 194 × 259 | Abaixo de 800 px |
| `pelagem.jpg` | Pelagem de felino com rosetas | 463 × 371 | Abaixo de 800 px |
| `areia.jpg` | Areia com sulcos formados pelo vento | 452 × 678 | Abaixo de 800 px |

## Novas imagens (Pexels — substituem as originais abaixo de 800 px)

Baixe em `static/images/novas/raw/` conforme `scripts/imagens-para-baixar.md`:

| Arquivo | Categoria | URL | Autor | Dimensões | Licença |
|---------|-----------|-----|-------|-----------|---------|
| `penas.jpg` | Penas de ave | https://www.pexels.com/photo/close-up-of-brown-bird-feathers-texture-36709960 | Raul Mex | 6000 × 4000 | Pexels License |
| `folha-verde.jpg` | Folha verde | https://www.pexels.com/photo/close-up-of-a-large-dark-green-leaf-18827180 | LExie Blessing | 3572 × 5000 | Pexels License |
| `argila.jpg` | Solo/argila | https://www.pexels.com/photo/brown-coarse-soil-12103291 | Roy Photos | 6000 × 4000 | Pexels License |
| `colmeia.jpg` | Colmeia | https://www.pexels.com/photo/honeycomb-structure-in-beehive-20012002 | hejpetrpepa Pepa | 6000 × 4000 | Pexels License |
| `veias-folha.jpg` | Veias de folha | https://www.pexels.com/photo/close-up-of-leaf-veins-with-natural-texture-33527424 | Kaiya Inouye | 3840 × 5760 | Pexels License |
| `folhagem.jpg` | Folhagem verde | https://www.pexels.com/photo/lush-green-foliage-background-for-nature-lovers-31742956 | Nikita Pishchugin | 4160 × 6240 | Pexels License |
| `pelagem.jpg` | Pelagem animal | https://www.pexels.com/photo/close-up-of-animal-fur-texture-29878485 | Wallace Castro | 3456 × 5184 | Pexels License |
| `areia.jpg` | Areia | https://www.pexels.com/photo/close-up-of-sand-texture-with-natural-patterns-39810673 | chabraoui el hachemi | 3072 × 4080 | Pexels License |
| `aneis-arvore.jpg` | Anéis de tronco | https://www.pexels.com/photo/close-up-of-tree-trunk-cross-section-with-growth-rings-37308882 | wal_ 172619 | 6000 × 4000 | Pexels License |
| `madeira-verde.jpg` | Madeira verde | https://www.pexels.com/photo/texture-of-a-green-pine-tree-branch-5633679 | Jorge Urosa | 2160 × 3840 | Pexels License |

## Variantes WebP

Geradas com `sharp` pelo script `scripts/imagens.mjs`:

- `static/images/novas/heroes/*.webp` — 1920 px de largura, qualidade 78 (heroes e fundos de tela).
- `static/images/novas/cards/*.webp` — 800 px de largura, qualidade 78 (cards, painéis e texturas).
- `static/images/novas/logo-selo.png` — logo recortado (transparência preservada) para o selo areia.

## Uso por tela

| Tela / módulo | Foto |
|---------------|------|
| Landing — hero | `heroes/landing.webp` |
| Landing — galeria | cards das 10 fotografias |
| Login — painel foto | `heroes/login.webp` |
| Painel / fundo das áreas | `cards/fundo.webp` |
| Cooperados | `heroes/cooperados.webp` / `cards/cooperados.webp` |
| Compras coletivas | `heroes/compras.webp` / `cards/compras.webp` |
| Estoque | `heroes/estoque.webp` / `cards/estoque.webp` |
| Comercialização | `heroes/comercializacao.webp` / `cards/comercializacao.webp` |
| Produtor — muda | `cards/muda.webp` |
| Estados vazios / destaques | `cards/penas.webp`, `cards/pelagem.webp`, `cards/areia.webp` |

Fotos reaproveitadas quando necessário usam `background-position`, `background-size` e overlay diferentes, conforme a identidade de cada módulo.

---

> Todas as imagens do Pexels estão sob a Pexels License (livre para uso comercial,
> sem atribuição obrigatória, mas recomendada). Nenhuma imagem contém marcas,
> pessoas identificáveis ou obras protegidas.

### Fotos públicas adicionadas (Pexels License)

| Arquivo | Uso | Autoria | Fonte |
|---|---|---|---|
| `produtor-campo.webp` | Hero do módulo Cooperados | Pexels (foto 28753124) | https://www.pexels.com/photo/28753124/ |
| `graos-saco.webp` | Hero do módulo Compras (insumos) | Pexels (foto 9854639) | https://www.pexels.com/photo/9854639/ |
| `armazem-graos.webp` | Hero do módulo Estoque | Pexels (foto 40958790) | https://www.pexels.com/photo/40958790/ |
| `feira-verduras.webp` | Hero do módulo Comercialização | Pexels (foto 17160606) | https://www.pexels.com/photo/17160606/ |
| `lavoura-entardecer.webp` | Hero da landing | Pexels (foto 33786603) | https://www.pexels.com/photo/33786603/ |
| `galpao-sacos.webp` | Hero do login (foto escura) | Pexels (foto 12293641) | https://www.pexels.com/photo/12293641/ |
| `maos-terra.webp` | Área do produtor / "como participar" | Pexels (foto 15182672) | https://www.pexels.com/photo/15182672/ |
| `graos-feira.webp` | Galeria de texturas | Pexels (foto 17555574) | https://www.pexels.com/photo/17555574/ |
| `caixotes-legumes.webp` | Galeria de texturas | Pexels (foto 12532621) | https://www.pexels.com/photo/12532621/ |
| `graos-arroz.webp` | Galeria de texturas | Pexels (foto 164504) | https://www.pexels.com/photo/164504/ |
| `peneira-sementes.webp` | Galeria de texturas | Pexels (foto 11722629) | https://www.pexels.com/photo/11722629/ |
| `estufa-linhas.webp` | Imagem clara (fundo com texto escuro) | Pexels (foto 16678080) | https://www.pexels.com/photo/16678080/ |
| `lavoura-aerea.webp` | Imagem clara (fundo com texto escuro) | Pexels (foto 32047262) | https://www.pexels.com/photo/32047262/ |

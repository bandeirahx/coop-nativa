# Imagens para baixar — Nativa Coop

As 10 imagens RAW abaixo de 800 px precisam ser substituídas por fotos com
largura mínima de 800 px (recomendado: ≥ 1200 px). Todas estão no Pexels com
licença livre para uso comercial.

## Como baixar cada imagem

Acesse cada URL abaixo, faça o download da imagem original e salve como
`static/images/novas/raw/<nome>.jpg`. Depois rode o script de conversão para
gerar os WebP (veja `scripts/imagens.mjs`).

| # | Arquivo destino | Categoria | URL do Pexels | Autor | Dimensões | Licença |
|---|-----------------|-----------|---------------|-------|-----------|---------|
| 1 | `penas.jpg` | Penas de ave (textura) | https://www.pexels.com/photo/close-up-of-brown-bird-feathers-texture-36709960 | Raul Mex | 6000 × 4000 | Pexels License |
| 2 | `folha-verde.jpg` | Folha verde close-up | https://www.pexels.com/photo/close-up-of-a-large-dark-green-leaf-18827180 | LExie Blessing | 3572 × 5000 | Pexels License |
| 3 | `argila.jpg` | Solo/argila marrom | https://www.pexels.com/photo/brown-coarse-soil-12103291 | Roy Photos | 6000 × 4000 | Pexels License |
| 4 | `colmeia.jpg` | Colmeia / favo de mel | https://www.pexels.com/photo/honeycomb-structure-in-beehive-20012002 | hejpetrpepa Pepa | 6000 × 4000 | Pexels License |
| 5 | `veias-folha.jpg` | Veias de folha | https://www.pexels.com/photo/close-up-of-leaf-veins-with-natural-texture-33527424 | Kaiya Inouye | 3840 × 5760 | Pexels License |
| 6 | `folhagem.jpg` | Folhagem verde densa | https://www.pexels.com/photo/lush-green-foliage-background-for-nature-lovers-31742956 | Nikita Pishchugin | 4160 × 6240 | Pexels License |
| 7 | `pelagem.jpg` | Pelagem animal | https://www.pexels.com/photo/close-up-of-animal-fur-texture-29878485 | Wallace Castro | 3456 × 5184 | Pexels License |
| 8 | `areia.jpg` | Areia com padrões | https://www.pexels.com/photo/close-up-of-sand-texture-with-natural-patterns-39810673 | chabraoui el hachemi | 3072 × 4080 | Pexels License |
| 9 | `aneis-arvore.jpg` | Anéis de tronco | https://www.pexels.com/photo/close-up-of-tree-trunk-cross-section-with-growth-rings-37308882 | wal_ 172619 | 6000 × 4000 | Pexels License |
| 10 | `madeira-verde.jpg` | Madeira verde / casca | https://www.pexels.com/photo/texture-of-a-green-pine-tree-branch-5633679 | Jorge Urosa | 2160 × 3840 | Pexels License |

## Após baixar, converter para WebP

Rode o script de conversão (exemplo com ImageMagick):

```bash
# Exemplo para cada imagem (substituir <nome>):
convert static/images/novas/raw/<nome>.jpg -resize 800x800\> -quality 78 static/images/novas/cards/<nome>.webp
convert static/images/novas/raw/<nome>.jpg -resize 1920x1080\> -quality 78 static/images/novas/heroes/<nome>.webp
```

Ou use o script existente `scripts/imagens.mjs`.

## Uso no design-tokens.css

Após converter, o `design-tokens.css` já referencia esses arquivos via:

- `--tex-*` → usa `cards/<nome>.webp` (800px)
- `--img-hero-*` → usa `heroes/<nome>.webp` (1920px)

Exemplo: `--tex-argila: var(--img-card-argila)` → `cards/argila.webp`

---

> **Nota:** Todas as imagens são do Pexels (pexels.com/license), livre para uso
> comercial. Nenhuma imagem contém marcas, pessoas identificáveis ou obras
> protegidas que exijam atribuição adicional.

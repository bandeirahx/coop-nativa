# Relatório de Imagens — Nativa Coop

## Resumo executivo

Todas as fotografias existentes no projeto foram mapeadas e organizadas por uso (heróis para backgrounds grandes, cards para cards menores). O design-tokens.css agora referencia todos os arquivos WebP existentes. Algumas imagens RAW originais têm resolução abaixo do recomendado (800px para cards, 1920px para heróis) — veja a seção "Imagens que precisam de reposição".

---

## 1. Imagens existentes no projeto

### A. Texturas originais — `static/images/textures/webp/`

| Arquivo | Uso | Dimensões (JPG original) | Tamanho WebP | Status |
|---------|-----|--------------------------|--------------|--------|
| madeira.webp | Cooperados | 1600x2400 | 156KB | ✔ Existe |
| graos.webp | Compras | 1600x2400 | 517KB | ✔ Existe |
| couro.webp | Estoque | 1600x1093 | 94KB | ✔ Existe |
| folhas.webp | Comercialização | 1600x1200 | 217KB | ✔ Existe |
| fruta.webp | Comercialização | 1600x2844 | 262KB | ✔ Existe |
| terra.webp | Login / Header | 1600x900 | 117KB | ✔ Existe |

### B. Imagens de conteúdo originais — `static/images/webp/`

| Arquivo | Uso | Dimensões (JPG original) | Tamanho WebP | Status |
|---------|-----|--------------------------|--------------|--------|
| hero.webp | Hero landing + login | 1800x2700 | 209KB | ✔ Existe |
| lavoura.webp | Conteúdo (não usado nas telas) | 1800x1200 | 94KB | ✔ Existe |
| semente.webp | "Como se tornar cooperado" | 1800x1200 | 63KB | ✔ Existe |

### C. Novas imagens do remoto — `static/images/novas/`

#### Heróis (backgrounds grandes, 1920px recomendado)

| Arquivo | Uso | Tamanho WebP | Dimensões (RAW) |
|---------|-----|--------------|-----------------|
| heroes/cooperados.webp | Hero módulo Cooperados | 236KB | — (WebP, não lido no Windows) |
| heroes/compras.webp | Hero módulo Compras | 128KB | — |
| heroes/estoque.webp | Hero módulo Estoque | 174KB | — |
| heroes/comercializacao.webp | Hero módulo Comercialização | 184KB | — |
| heroes/login.webp | Hero login | 228KB | — |
| heroes/landing.webp | Hero landing | 274KB | — |
| heroes/muda.webp | Hero muda/semente | 108KB | — |
| heroes/areia.webp | Hero areia | 502KB | — |
| heroes/argila.webp | Hero argila | 236KB | — |
| heroes/colmeia.webp | Hero colmeia | 128KB | — |
| heroes/folhagem.webp | Hero folhagem | 184KB | — |
| heroes/folha-verde.webp | Hero folha verde | 108KB | — |
| heroes/fundo.webp | Hero fundo | 228KB | — |
| heroes/madeira-verde.webp | Hero madeira verde | 228KB | — |
| heroes/pelagem.webp | Hero pelagem | 339KB | — |
| heroes/penas.webp | Hero penas | 141KB | — |
| heroes/veias-folha.webp | Hero veias folha | 274KB | — |
| heroes/aneis-arvore.webp | Hero anéis árvore | 174KB | — |

#### Cards (texturas menores, 800px recomendado)

| Arquivo | Uso | Tamanho WebP | Dimensões (RAW) |
|---------|-----|--------------|-----------------|
| cards/cooperados.webp | Card Cooperados | 95KB | — |
| cards/compras.webp | Card Compras | 45KB | — |
| cards/estoque.webp | Card Estoque | 66KB | — |
| cards/comercializacao.webp | Card Comercialização | 70KB | — |
| cards/login.webp | Card login | 90KB | — |
| cards/landing.webp | Card landing | 104KB | — |
| cards/muda.webp | Card muda | 40KB | — |
| cards/areia.webp | Card areia | 208KB | — |
| cards/argila.webp | Card argila | 95KB | — |
| cards/colmeia.webp | Card colmeia | 45KB | — |
| cards/folhagem.webp | Card folhagem | 70KB | — |
| cards/folha-verde.webp | Card folha verde | 40KB | — |
| cards/fundo.webp | Card fundo | 90KB | — |
| cards/madeira-verde.webp | Card madeira verde | 90KB | — |
| cards/pelagem.webp | Card pelagem | 132KB | — |
| cards/penas.webp | Card penas | 51KB | — |
| cards/veias-folha.webp | Card veias folha | 104KB | — |
| cards/aneis-arvore.webp | Card anéis árvore | 66KB | — |

#### Logo

| Arquivo | Uso | Dimensões | Tamanho | Status |
|---------|-----|-----------|---------|--------|
| novas/logo-selo.png | Logo Nativa Coop em selo | 2115x392 | 401KB | ✔ Existe |

### D. Logo original

| Arquivo | Uso | Tamanho | Status |
|---------|-----|---------|--------|
| static/logo.png | Logo original (não usada atualmente) | 458KB | ✔ Existe |
| static/favicon.svg | Favicon | 314 bytes | ✔ Existe |

---

## 2. Imagens que FALTAM ou precisam de correção

### 2.1 Caminhos quebrados no design-tokens.css (CORRIGIDO)

Foram corrigidos os caminhos das 6 variáveis de textura que apontavam para `/images/textures/*.webp` (não existiam). Agora apontam para `/images/textures/webp/*.webp` (existem) e para as novas imagens em `/images/novas/`.

### 2.2 Produtor usava JPG não otimizado (CORRIGIDO)

Caminho alterado de `/images/semente.jpg` (192KB) para `/images/webp/semente.webp` (63KB) com `loading="lazy"`.

### 2.3 Resoluções abaixo do recomendado (PRECISAM DE REPOSIÇÃO)

Segundo o brief: heroes ≤ 1920px largura, cards/texturas ≤ 800px largura.

| Arquivo RAW | Dimensões | Problema | Ação necessária |
|-------------|-----------|----------|-----------------|
| raw/pe~nas.jpg | 194x259 | Muito pequeno para card | Substituir por imagem ≥ 800px |
| raw/folha-verde.jpg | 365x547 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/argila.jpg | 525x350 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/colmeia.jpg | 515x388 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/veias-folha.jpg | 515x388 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/folhagem.jpg | 624x350 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/pelagem.jpg | 463x371 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/areia.jpg | 452x678 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/aneis-arvore.jpg | 547x365 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| raw/madeira-verde.jpg | 678x452 | Abaixo de 800px | Substituir por imagem ≥ 800px |
| hero.jpg | 1800x2700 | Acima de 1920px (hero) | Reprocessar com altura ≤ 1080 |
| fruta.jpg | 1600x2844 | Acima do recomendado | Reprocessar |
| graos.jpg | 1600x2400 | Acima do recomendado | Reprocessar |
| madeira.jpg | 1600x2400 | Acima do recomendado | Reprocessar |

**Imagens RAW que precisam ser substituídas (10 arquivos):** Todas as 10 imagens RAW da pasta `novas/raw/` têm dimensões abaixo de 800px largura, que é o mínimo recomendado para cards de destaque.

---

## 3. Cores por módulo (paleta oficial do grupo)

A paleta oficial usa verde como cor principal para todos os módulos. Cada módulo se distingue pela textura fotográfica, não por cor diferente:

| Módulo | Textura hero | Textura card | Cor (todos os módulos) |
|--------|-------------|--------------|------------------------|
| Cooperados | heroes/cooperados.webp | cards/cooperados.webp | Verde `#4F9808` |
| Compras | heroes/compras.webp | cards/compras.webp | Verde `#4F9808` |
| Estoque | heroes/estoque.webp | cards/estoque.webp | Verde `#4F9808` |
| Comercialização | heroes/comercializacao.webp | cards/comercializacao.webp | Verde `#4F9808` |
| Login | heroes/login.webp | cards/login.webp | Verde `#4F9808` |
| Landing | heroes/landing.webp | cards/landing.webp | Verde `#4F9808` |

*Nota: A paleta oficial do grupo (PROMPT_NATIVA_COOP.md, seção 2) define verde #4F9808 como cor da marca para todos os módulos. O brief anterior que pedia acentos diferentes por módulo (terracota, ouro, vinho, azul) foi substituído pela paleta oficial.*

---

## 4. Logo

| Item | Status | Observação |
|------|--------|------------|
| `static/logo.png` | Existe (458KB) | Logo original, não usada atualmente |
| `static/images/novas/logo-selo.png` | Existe (401KB, 2115x392) | Nova logo em selo, boa resolução |
| Versão transparente | Não verificada | Se a PNG tiver fundo branco, usar `mix-blend-multiply` sobre selo branco |
| Versão alta resolução | Não disponível | A logo-selo.png tem 2115px de largura, suficiente para uso em cabeçalhos |

---

## 5. Próximos passos recomendados

1. **Substituir as 10 imagens RAW abaixo de 800px** por fotos de agro com largura ≥ 800px (Unsplash/Pexels/Pixabay, licença comercial)
2. **Reprocessar hero.jpg** (1800x2700) para altura ≤ 1080px
3. **Reprocessar texturas grandes** (fruta 2844px, graos 2400px, madeira 2400px de altura) para ≤ 800px
4. **Verificar se a logo-selo.png tem fundo branco** e aplicar `mix-blend-multiply` se necessário
5. **Atualizar CREDITS.md** com as novas imagens de `/images/novas/`
6. **Gerar novos screenshots** após todas as correções (os anteriores usavam imagens antigas)

---

## 6. Onde cada imagem é usada no código

| Componente | Imagem | Caminho CSS |
|------------|--------|-------------|
| ModuloHero (Cooperados) | hero cooperados | `--img-hero-cooperados` |
| ModuloHero (Compras) | hero compras | `--img-hero-compras` |
| ModuloHero (Estoque) | hero estoque | `--img-hero-estoque` |
| ModuloHero (Comercialização) | hero comercializacao | `--img-hero-comercializacao` |
| Topbar/Login | hero login | `--img-hero-login` |
| Landing | hero landing | `--img-hero-landing` |
| Produtor / "Como se tornar cooperado" | muda | `--img-hero-muda` / `semente.webp` |
| Cards de módulo | card respectivo | `--img-card-{modulo}` |
| Texturas de fundo geral | texturas antigas | `--tex-{madeira,graos,couro,folhas,fruta,terra}` |

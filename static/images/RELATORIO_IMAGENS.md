# Relatório de Imagens — Nativa Coop

## Imagens existentes no projeto

### Texturas de módulo (WebP) — `static/images/textures/webp/`

| Arquivo | Uso | Dimensões (JPG original) | Tamanho WebP | Status |
|---------|-----|--------------------------|--------------|--------|
| madeira.webp | Cooperados (fundo + módulo) | 1600x2400 | 156KB | ✔ Existe |
| graos.webp | Compras (fundo + módulo) | 1600x2400 | 517KB | ✔ Existe |
| couro.webp | Estoque (fundo + módulo) | 1600x1093 | 94KB | ✔ Existe |
| folhas.webp | Comercialização (fundo + módulo) | 1600x1200 | 217KB | ✔ Existe |
| fruta.webp | Comercialização (fundo + módulo) | 1600x2844 | 262KB | ✔ Existe |
| terra.webp | Login / Header (fundo + módulo) | 1600x900 | 117KB | ✔ Existe |

### Imagens de conteúdo (WebP) — `static/images/webp/`

| Arquivo | Uso | Dimensões (JPG original) | Tamanho WebP | Status |
|---------|-----|--------------------------|--------------|--------|
| hero.webp | Hero landing + login | 1800x2700 | 209KB | ✔ Existe |
| lavoura.webp | Conteúdo (não usado nas telas) | 1800x1200 | 94KB | ✔ Existe |
| semente.webp | "Como se tornar cooperado" | 1800x1200 | 63KB | ✔ Existe |

### Logo e favicon

| Arquivo | Uso | Tamanho | Status |
|---------|-----|---------|--------|
| logo.png | Logo Nativa Coop (todos os cabeçalhos) | 458KB | ✔ Existe |
| favicon.svg | Favicon | 314 bytes | ✔ Existe |

---

## Imagens que FALTAM ou precisam de correção

### 1. Caminhos quebrados no `design-tokens.css` (CRÍTICO)

As variáveis de textura apontam para caminhos inexistentes:

| Variável | Caminho atual (quebrado) | Caminho correto | Arquivo existe? |
|----------|-------------------------|-----------------|-----------------|
| `--tex-madeira` | `/images/textures/madeira.webp` | `/images/textures/webp/madeira.webp` | ✔ Sim |
| `--tex-graos` | `/images/textures/graos.webp` | `/images/textures/webp/graos.webp` | ✔ Sim |
| `--tex-couro` | `/images/textures/couro.webp` | `/images/textures/webp/couro.webp` | ✔ Sim |
| `--tex-folhas` | `/images/textures/folhas.webp` | `/images/textures/webp/folhas.webp` | ✔ Sim |
| `--tex-fruta` | `/images/textures/fruta.webp` | `/images/textures/webp/fruta.webp` | ✔ Sim |
| `--tex-terra` | `/images/textures/terra.webp` | `/images/textures/webp/terra.webp` | ✔ Sim |
| `--tex-hero` | `/images/webp/hero.webp` | `/images/webp/hero.webp` | ✔ Sim (correto) |

**Efeito:** Nenhuma textura de módulo está carregando nas telas (heróis e cards sem fundo fotográfico).

### 2. Produtor usa JPG não otimizado (CRÍTICO)

| Arquivo | Caminho atual | Caminho correto | Motivo |
|---------|--------------|-----------------|--------|
| semente | `/images/semente.jpg` | `/images/webp/semente.webp` | JPG de 192KB, WebP de 63KB (otimizado) |

**Efeito:** Tela do produtor carrega imagem maior e desnecessária.

### 3. Resoluções acima do recomendado

Segundo o brief: heroes ≤ 1920px largura, cards/texturas ≤ 800px largura.

| Arquivo | Dimensões atual | Máx recomendado | Ação |
|---------|-----------------|-----------------|------|
| hero.jpg | 1800x2700 | 1920x1080 (hero) | Reprocessar WebP com altura reduzida |
| fruta.jpg | 1600x2844 | 800x800 (textura) | Reprocessar WebP (altura excessiva) |
| graos.jpg | 1600x2400 | 800x800 (textura) | Reprocessar WebP |
| madeira.jpg | 1600x2400 | 800x800 (textura) | Reprocessar WebP |
| fruta.webp | ? | 800x800 | Verificar/reprocessar |
| graos.webp | ? | 800x800 | Verificar/reprocessar |
| madeira.webp | ? | 800x800 | Verificar/reprocessar |

---

## Cores necessárias por módulo (paleta oficial)

| Módulo | Textura | Cor dominante (acento) | Uso da cor |
|--------|---------|------------------------|------------|
| Cooperados | madeira rústica | Verde `#4F9808` | Título, ícones, bordas, badges, botão primário, menu ativo |
| Compras | grãos (café/trigo/milho) | Verde `#4F9808` | Título, ícones, bordas, badges, botão primário, menu ativo |
| Estoque | couro curtido / fibra | Verde `#4F9808` | Título, ícones, bordas, badges, botão primário, menu ativo |
| Comercialização | casca de frutas / folhas | Verde `#4F9808` | Título, ícones, bordas, badges, botão primário, menu ativo |
| Login / Header | terra / lavoura | Verde `#4F9808` | Título, ícones, bordas, badges, botão primário, menu ativo |

*Nota: A paleta oficial do grupo usa verde como cor principal para todos os módulos (diferente do brief anterior que pedia acentos diferentes por módulo). Cada módulo se distingue pela textura fotográfica, não por cor.*

---

## Logo

| Item | Status | Observação |
|------|--------|------------|
| `static/logo.png` | Existe (458KB) | Usada em todos os cabeçalhos via componente `Logo.svelte` |
| Versão transparente | Não verificada | Se tiver fundo branco, colocar dentro de "selo" com fundo branco (conforme paleta oficial já usa bg-branco para o selo) |
| Versão alta resolução | Não disponível | A logo atual é 458KB; se precisar de melhor resolução, aviar |

### Uso da logo nas telas

| Componente | Caminho | Fundo do selo |
|------------|---------|---------------|
| Landing header | `/logo.png` | branco (`fundo="branco"`) |
| Login | `/logo.png` | branco (`fundo="branco"`) |
| Topbar gestão | `/logo.png` | branco (`fundo="branco"`) |
| Sidebar gestão | `/logo.png` | branco (`fundo="branco"`) |
| Rodapé landing | `/logo.png` | branco (`fundo="branco"`) |
| Página /telas | `/logo.png` | branco (direto) |
| Página /design | `/logo.png` | branco (direto) |

*Nota: A paleta oficial usa fundo branco para a página e para o selo da logo, então o `mix-blend-multiply` sobre fundo branco remove o halo branco da PNG.*

---

## Próximos passos recomendados

1. Corrigir caminhos no `design-tokens.css` (adicionar `/webp/` nas 6 variáveis de textura)
2. Corrigir caminho no produtor (`+page.svelte`) de `.jpg` para `.webp`
3. Reprocessar texturas com largura ≤ 800px (fruta, graos, madeira) e hero com altura adequada
4. Verificar se a logo PNG tem fundo branco; se tiver, o `mix-blend-multiply` já trata isso sobre o selo branco
5. Atualizar `CREDITS.md` se houver mudanças nos arquivos usados

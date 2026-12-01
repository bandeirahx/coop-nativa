<script lang="ts">
	import Logo from '#lib/components/ui/Logo.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import AccessibilityBar from '#lib/components/layout/AccessibilityBar.svelte';
	import {
		Phone, Mail, MapPin, LogIn, UserPlus, Menu, X, Sprout, HandCoins, ShieldCheck, Users, ShoppingBasket, Wheat, Store,
		Smartphone, Scale, ClipboardCheck, FileText, IdCard, Hash, KeyRound, Building2, CircleHelp, ChevronDown, Handshake
	} from 'lucide-svelte';

	const secoes = [
		{ href: '#o-que-fazemos', texto: 'O que fazemos', icone: Sprout },
		{ href: '#vantagens', texto: 'Vantagens', icone: Handshake },
		{ href: '#como-participar', texto: 'Como participar', icone: UserPlus },
		{ href: '#duvidas', texto: 'Dúvidas', icone: CircleHelp },
		{ href: '#contato', texto: 'Contato', icone: Phone }
	];
	const numeros = [
		{ n: '248', t: 'cooperados', icone: Users },
		{ n: '14', t: 'municípios atendidos', icone: MapPin },
		{ n: '3.600 t', t: 'produzidas na safra', icone: Wheat }
	];
	const processos = [
		{ icone: Users, titulo: 'Cadastro', texto: 'Cooperados, propriedades e capacidade produtiva sempre atualizados.' },
		{ icone: ShoppingBasket, titulo: 'Compra coletiva de insumos', texto: 'Campanhas, pedidos, compra com fornecedor, estoque e distribuição.' },
		{ icone: Wheat, titulo: 'Produção', texto: 'Registro da produção disponível de cada cooperado.' },
		{ icone: Store, titulo: 'Comercialização', texto: 'Catálogo de produtos e pedidos de compradores.' }
	];
	const vantagens = [
		{ icone: HandCoins, titulo: 'Compra em conjunto', texto: 'Os pedidos de todos são reunidos antes da compra com o fornecedor.' },
		{ icone: Scale, titulo: 'Divisão proporcional', texto: 'O limite de insumos de cada campanha acompanha as suas cotas.' },
		{ icone: Smartphone, titulo: 'Acompanhe pelo celular', texto: 'Veja campanhas, pedidos e propriedades em uma área simples, com letras grandes.' },
		{ icone: ClipboardCheck, titulo: 'Tudo registrado', texto: 'Cada entrada e saída do estoque fica anotada com identificação própria.' }
	];
	const passos = [
		{ icone: Building2, texto: 'Procure a sede da cooperativa ou fale com a equipe.' },
		{ icone: IdCard, texto: 'Apresente seus documentos e os dados da propriedade.' },
		{ icone: Hash, texto: 'Escolha a quantidade de cotas de participação.' },
		{ icone: KeyRound, texto: 'Receba seu acesso e participe das campanhas.' }
	];
	const duvidas = [
		['O que são as cotas de participação?', 'Todo cooperado tem uma quantidade de cotas. Ela define o limite de insumos que pode ser pedido em cada campanha.'],
		['Como faço um pedido de insumos?', 'Consulte as campanhas abertas na sua área e solicite ao Administrador/Gestor da cooperativa, que registra o pedido em seu nome.'],
		['O pagamento é feito pelo site?', 'Não. O pagamento é feito fora do sistema e confirmado por uma pessoa autorizada da cooperativa. Só então a entrega é liberada.'],
		['Empresas também podem ser cooperadas?', 'Sim. O cadastro aceita pessoa física, com CPF, e pessoa jurídica, com CNPJ.']
	];
	const telefone = 'tel:+556330000000';
	let menu: HTMLElement | undefined = $state();
</script>

<svelte:head>
	<title>Nativa Coop · Cooperativa agrícola do Tocantins</title>
	<meta name="description" content="A Nativa Coop reúne produtores do Tocantins para comprar insumos em conjunto, organizar a produção e vender com mais força." />
</svelte:head>

<header class="sticky top-0 z-30 border-b border-borda bg-branco">
	<div class="mx-auto flex min-h-16 max-w-[100rem] flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-1 sm:px-6 lg:px-10">
		<a href="/" class="shrink-0"><Logo rotulo="Nativa Coop – página inicial" class="h-6 min-[400px]:h-7 sm:h-9" /></a>
		<nav aria-label="Seções da página" class="hidden xl:block">
			<ul class="flex gap-6 text-[0.9375rem] font-medium">
				{#each secoes as s (s.href)}<li><a href={s.href} class="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{s.texto}</a></li>{/each}
			</ul>
		</nav>
		<div class="ml-auto flex items-center gap-1 sm:gap-2 xl:ml-0">
			<AccessibilityBar />
			<button type="button" popovertarget="menu-site" class="btn-barra xl:!hidden"><Menu size={20} aria-hidden="true" /><span>Menu</span></button>
			<Button href="/login" class="max-sm:!hidden"><LogIn size={18} aria-hidden="true" />Entrar</Button>
		</div>
	</div>
</header>

<div bind:this={menu} id="menu-site" popover class="fixed inset-auto top-16 right-3 m-0 max-h-[calc(100dvh-5rem)] w-72 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-[var(--radius-card)] border border-controle bg-branco p-2 text-marrom-escuro shadow-flutuante">
	<nav aria-label="Menu da página">
		<ul>
			<li class="mb-1 border-b border-borda pb-1 sm:hidden"><a href="/login" class="flex min-h-12 items-center gap-3 rounded-md px-3 font-semibold hover:bg-marrom-claro"><LogIn size={20} class="text-verde-escuro" aria-hidden="true" />Entrar no sistema</a></li>
			{#each secoes as s (s.href)}
				<li><a href={s.href} onclick={() => menu?.hidePopover()} class="flex min-h-12 items-center gap-3 rounded-md px-3 font-semibold hover:bg-marrom-claro"><s.icone size={20} class="text-verde-escuro" aria-hidden="true" />{s.texto}</a></li>
			{/each}
		</ul>
	</nav>
	<button type="button" popovertarget="menu-site" popovertargetaction="hide" class="mt-1 flex min-h-12 w-full items-center gap-3 border-t border-borda px-3 font-semibold"><X size={20} aria-hidden="true" />Fechar menu</button>
</div>

<main id="conteudo" tabindex="-1">
	<section class="mx-auto grid max-w-[100rem] items-center gap-8 px-4 py-8 sm:px-6 lg:px-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12 md:py-16">
		<div>
			<p class="mb-4 flex items-center gap-2 font-semibold text-verde-escuro"><MapPin size={18} class="shrink-0" aria-hidden="true" />Cooperativa agrícola do Tocantins</p>
			<h1 class="text-[2.125rem] font-extrabold sm:text-5xl lg:text-[3.5rem]">Juntos, plantamos mais e compramos melhor.</h1>
			<p class="mt-5 max-w-lg text-lg leading-relaxed">A Nativa Coop reúne produtores para comprar insumos em conjunto, organizar a produção e vender com mais força.</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row">
				<Button href="#como-participar" grande><UserPlus size={20} aria-hidden="true" />Quero ser cooperado</Button>
				<Button href="/login" variante="contorno" grande><LogIn size={20} aria-hidden="true" />Acessar o sistema</Button>
			</div>
			<p class="mt-5 flex items-center gap-2 text-sm text-marrom"><ShieldCheck size={18} class="shrink-0 text-verde-escuro" aria-hidden="true" />Para produtores com CPF ou CNPJ</p>
		</div>
		<img src="/images/hero.webp" alt="Lavoura plantada em fileiras, com serras ao fundo" width="1000" height="1500" fetchpriority="high"
			class="h-60 w-full rounded-[var(--radius-card)] object-cover object-[50%_58%] sm:h-96 md:h-[34rem]" />
	</section>

	<section class="fundo-escuro bg-marrom text-branco" aria-label="Números da cooperativa">
		<ul class="mx-auto grid max-w-[100rem] gap-5 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-10">
			{#each numeros as item (item.t)}
				<li class="flex items-center gap-4">
					<item.icone size={36} class="shrink-0" aria-hidden="true" />
					<p class="text-sm"><span class="block font-titulo text-3xl font-extrabold">{item.n}</span> {item.t}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section id="o-que-fazemos" class="mx-auto max-w-[100rem] px-4 py-16 sm:px-6 lg:px-10" aria-labelledby="oque">
		<div class="max-w-2xl">
			<h2 id="oque" class="text-3xl sm:text-4xl">O que a cooperativa faz</h2>
			<p class="mt-3 text-lg text-marrom">Do cadastro do produtor à venda da safra, em um só lugar.</p>
		</div>
		<ol class="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each processos as p, i (p.titulo)}
				<li class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-t-2 border-verde-escuro py-6 sm:block">
					<p.icone size={36} class="row-span-2 text-verde-escuro" aria-hidden="true" />
					<h3 class="text-xl sm:mt-4"><span class="block text-sm font-semibold text-marrom">Etapa {i + 1}</span>{p.titulo}</h3>
					<p class="mt-2 text-marrom">{p.texto}</p>
				</li>
			{/each}
		</ol>
	</section>

	<section id="vantagens" class="border-y border-borda bg-marrom-claro" aria-labelledby="vant">
		<div class="mx-auto grid max-w-[100rem] items-center gap-10 px-4 py-16 sm:px-6 lg:px-10 lg:grid-cols-2 lg:gap-14">
			<img src="/images/lavoura.webp" alt="Folhas verdes iluminadas pelo sol em uma plantação" width="1200" height="800" loading="lazy" class="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover" />
			<div>
				<h2 id="vant" class="text-3xl sm:text-4xl">Por que ser cooperado</h2>
				<ul class="mt-8 grid gap-6 sm:grid-cols-2">
					{#each vantagens as v (v.titulo)}
						<li>
							<v.icone size={28} class="text-verde-escuro" aria-hidden="true" />
							<h3 class="mt-3 text-lg">{v.titulo}</h3>
							<p class="mt-1 text-marrom">{v.texto}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section id="como-participar" class="mx-auto grid max-w-[100rem] items-start gap-10 px-4 py-16 sm:px-6 lg:px-10 md:grid-cols-2 md:gap-14" aria-labelledby="como">
		<div>
			<h2 id="como" class="text-3xl sm:text-4xl">Como se tornar cooperado</h2>
			<ol class="mt-8">
				{#each passos as p, i (p.texto)}
					<li class="relative flex gap-4 pb-7 last:pb-0">
						<!-- linha que liga um passo ao próximo -->
						{#if i < passos.length - 1}<span class="absolute top-12 bottom-0 left-6 w-px bg-controle" aria-hidden="true"></span>{/if}
						<span class="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-verde-escuro text-verde-escuro"><p.icone size={22} aria-hidden="true" /></span>
						<p class="text-lg"><span class="block text-sm font-semibold text-marrom">Passo {i + 1}</span>{p.texto}</p>
					</li>
				{/each}
			</ol>
		</div>
		<img src="/images/semente.webp" alt="Muda verde nascendo da terra escura" width="1200" height="800" loading="lazy" class="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover md:aspect-[4/5]" />
	</section>

	<section id="duvidas" class="border-t border-borda" aria-labelledby="faq">
		<div class="mx-auto max-w-5xl px-4 py-16 sm:px-6">
			<h2 id="faq" class="flex items-center gap-3 text-3xl sm:text-4xl"><CircleHelp size={32} class="shrink-0 text-verde-escuro" aria-hidden="true" />Dúvidas frequentes</h2>
			<div class="mt-8 border-t border-controle">
				{#each duvidas as [pergunta, resposta] (pergunta)}
					<details class="group border-b border-borda">
						<summary class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
							{pergunta}<ChevronDown size={22} class="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
						</summary>
						<p class="pb-5 text-marrom">{resposta}</p>
					</details>
				{/each}
			</div>
		</div>
	</section>

	<section class="fundo-escuro bg-marrom text-branco" aria-labelledby="chamada">
		<div class="mx-auto flex max-w-[100rem] flex-col items-start gap-6 px-4 py-12 sm:px-6 lg:px-10 md:flex-row md:items-center md:justify-between">
			<div>
				<h2 id="chamada" class="text-2xl !text-branco sm:text-3xl">Vamos plantar juntos?</h2>
				<p class="mt-2">Fale com a equipe e saiba como entrar para a cooperativa.</p>
			</div>
			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
				<Button href={telefone} variante="contorno" grande><Phone size={20} aria-hidden="true" />Ligar agora</Button>
				<Button href="mailto:contato@nativacoop.example" variante="contorno" grande><Mail size={20} aria-hidden="true" />Enviar e-mail</Button>
			</div>
		</div>
	</section>
</main>

<footer id="contato" class="fundo-escuro bg-marrom-escuro text-branco">
	<div class="mx-auto grid max-w-[100rem] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:px-10 lg:grid-cols-[1.4fr_1fr_1fr]">
		<div><Logo sobreEscuro class="h-8" /><p class="mt-4 max-w-xs text-sm">Cooperativa agrícola do Tocantins. Produtores comprando, produzindo e vendendo em conjunto.</p></div>
		<nav aria-labelledby="rodape-nav">
			<h2 id="rodape-nav" class="mb-3 text-base !text-branco">Navegue</h2>
			<ul class="text-sm">
				{#each secoes.slice(0, 4) as s (s.href)}<li><a href={s.href} class="inline-flex min-h-10 items-center gap-2 underline-offset-4 hover:underline"><s.icone size={16} aria-hidden="true" />{s.texto}</a></li>{/each}
				<li><a href="/login" class="inline-flex min-h-10 items-center gap-2 underline-offset-4 hover:underline"><LogIn size={16} aria-hidden="true" />Entrar no sistema</a></li>
			</ul>
		</nav>
		<div>
			<h2 class="mb-3 text-base !text-branco">Contato</h2>
			<ul class="text-sm">
				<li class="flex min-h-10 items-center gap-2"><MapPin size={16} aria-hidden="true" />Palmas – TO</li>
				<li><a href={telefone} class="inline-flex min-h-10 items-center gap-2 underline-offset-4 hover:underline"><Phone size={16} aria-hidden="true" />(63) 3000-0000</a></li>
				<li><a href="mailto:contato@nativacoop.example" class="inline-flex min-h-10 items-center gap-2 underline-offset-4 hover:underline"><Mail size={16} aria-hidden="true" />contato@nativacoop.example</a></li>
			</ul>
		</div>
	</div>
	<p class="mx-auto flex max-w-[100rem] items-center gap-2 border-t border-branco/20 px-4 py-5 text-sm sm:px-6 lg:px-10"><FileText size={16} class="shrink-0" aria-hidden="true" />Protótipo acadêmico · dados fictícios</p>
</footer>

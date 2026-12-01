<script lang="ts">
	import { goto } from '$app/navigation';
	import Logo from '#lib/components/ui/Logo.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { entrar, areaDoPerfil, nomesPerfil, usuariosDemo, loginsDemo, SENHA_DEMO, type Perfil } from '#lib/stores/auth.ts';
	import { validarCPF, validarCNPJ } from '#lib/utils/validacao.ts';
	import AccessibilityBar from '#lib/components/layout/AccessibilityBar.svelte';
	import { UserCog, ClipboardList, Wheat, ChevronRight, LogIn, Lock, User } from 'lucide-svelte';

	let login = $state('');
	let senha = $state('');
	let erroLogin = $state('');
	let erroSenha = $state('');
	let erroGeral = $state('');

	function demo(p: Perfil) {
		entrar(p);
		goto(areaDoPerfil(p));
	}
	function enviar(e: SubmitEvent) {
		e.preventDefault();
		erroLogin = erroSenha = erroGeral = '';
		const ehEmail = login.includes('@');
		if (!login) erroLogin = 'Informe seu CPF, CNPJ ou e-mail.';
		else if (!ehEmail && !(validarCPF(login) || validarCNPJ(login))) erroLogin = 'CPF/CNPJ inválido. Verifique os números.';
		if (!senha) erroSenha = 'Informe sua senha.';
		if (erroLogin || erroSenha) return;
		const limpo = (t: string) => (t.includes('@') ? t.trim().toLowerCase() : t.replace(/\D/g, ''));
		const perfil = (Object.keys(loginsDemo) as Perfil[]).find((p) => limpo(loginsDemo[p]) === limpo(login));
		if (perfil && senha === SENHA_DEMO) return demo(perfil);
		erroGeral = 'Usuário ou senha incorretos.';
	}
	const demos = [
		{ p: 'gestor' as Perfil, icone: UserCog },
		{ p: 'operacional' as Perfil, icone: ClipboardList },
		{ p: 'agricultor' as Perfil, icone: Wheat }
	];
</script>

<svelte:head><title>Entrar · Nativa Coop</title></svelte:head>

<div class="grid min-h-dvh md:grid-cols-2">
	<div class="relative hidden md:block">
		<img src="/images/hero.webp" alt="" class="absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
	</div>

	<div class="flex min-w-0 flex-col px-4 py-4 sm:px-10">
		<header class="flex items-center justify-between gap-3">
			<a href="/"><Logo rotulo="Nativa Coop – página inicial" class="h-8 sm:h-9" /></a>
			<AccessibilityBar />
		</header>

		<main id="conteudo" tabindex="-1" class="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-8">
			<div>
				<h1 class="text-3xl">Entrar</h1>
				<p class="mt-2 text-marrom">Campos com <span class="text-erro" aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios.</p>
			</div>

			<form onsubmit={enviar} class="flex flex-col gap-4" novalidate>
				{#if erroGeral}<p role="alert" class="rounded-md bg-erro-claro p-3 text-sm font-medium text-erro">{erroGeral}</p>{/if}
				<Input id="login" icone={User} label="CPF, CNPJ ou e-mail" bind:value={login} erro={erroLogin} autocomplete="username" required />
				<Input id="senha" icone={Lock} label="Senha" type="password" bind:value={senha} erro={erroSenha} autocomplete="current-password" required />
				<button type="button" onclick={() => (erroGeral = 'Recuperação de senha indisponível no protótipo.')} class="link self-start text-sm">Esqueci minha senha</button>
				<Button type="submit" grande><LogIn size={18} aria-hidden="true" />Entrar</Button>
			</form>

			<section aria-labelledby="demo" class="border-t border-borda pt-6">
				<h2 id="demo" class="mb-2 text-base">Entrar como demonstração</h2>
				<p class="mb-2 text-sm text-marrom">Um clique abaixo, ou use no formulário a senha <strong>{SENHA_DEMO}</strong>.</p>
				<ul class="divide-y divide-borda">
					{#each demos as d (d.p)}
						<li>
							<button type="button" class="flex min-h-14 w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-marrom-claro" onclick={() => demo(d.p)}>
								<d.icone size={20} class="shrink-0 text-verde-escuro" aria-hidden="true" />
								<span class="flex-1"><span class="block font-semibold">{nomesPerfil[d.p]}</span><span class="block text-sm text-marrom">{usuariosDemo[d.p].nome} · {loginsDemo[d.p]}</span></span>
								<ChevronRight size={18} class="shrink-0 text-marrom" aria-hidden="true" />
							</button>
						</li>
					{/each}
				</ul>
			</section>
		</main>
	</div>
</div>

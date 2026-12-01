<script lang="ts">
	import { goto } from '$app/navigation';
	import { usuario, sair, nomesPerfil } from '#lib/stores/auth.ts';
	import AccessibilityBar from './AccessibilityBar.svelte';
	import { LogOut } from 'lucide-svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	const sairAgora = () => { sair(); goto('/login'); };
</script>

<header class="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 border-b border-borda bg-branco px-3 lg:justify-end lg:px-8">
	<a href="/gestao" class="lg:hidden"><Logo rotulo="Nativa Coop – painel" class="h-7 sm:h-8" /></a>
	<div class="flex items-center gap-1 sm:gap-4">
		<AccessibilityBar />
		<div class="hidden border-l border-borda pl-4 text-right leading-tight sm:block">
			<p class="text-sm font-semibold text-marrom">{$usuario?.nome}</p>
			<p class="text-xs text-marrom">{$usuario ? nomesPerfil[$usuario.perfil] : ''}</p>
		</div>
		<button type="button" class="btn-barra" onclick={sairAgora}><LogOut size={20} aria-hidden="true" /><span>Sair</span></button>
	</div>
</header>

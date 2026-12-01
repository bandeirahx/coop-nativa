<script lang="ts">
	import type { Snippet } from 'svelte';
	let { colunas, legenda = 'Registros', vazio = 'Nenhum registro encontrado.', vazia = false, children }: {
		colunas: string[]; legenda?: string; vazio?: string; vazia?: boolean; children: Snippet;
	} = $props();

	// no celular as linhas viram blocos (display), o que apagaria a semântica de tabela: os papéis a mantêm
	function papeis(tabela: HTMLTableElement) {
		const marcar = () => {
			tabela.querySelectorAll('tbody tr').forEach((e) => e.setAttribute('role', 'row'));
			tabela.querySelectorAll('tbody td').forEach((e) => e.setAttribute('role', 'cell'));
		};
		marcar();
		const obs = new MutationObserver(marcar);
		obs.observe(tabela, { childList: true, subtree: true });
		return () => obs.disconnect();
	}
</script>

<!-- papéis redundantes de propósito: no celular o display muda e o navegador perde a semântica -->
<!-- svelte-ignore a11y_no_redundant_roles -->
<div class="relative rounded-[var(--radius-card)] sm:overflow-x-auto sm:border sm:border-borda sm:bg-branco">
	<table role="table" class="resp w-full text-left text-sm" {@attach papeis}>
		<caption class="sr-only">{legenda}</caption>
		<thead role="rowgroup" class="border-b border-controle text-marrom">
			<tr role="row">{#each colunas as c (c)}<th role="columnheader" scope="col" class="px-4 py-3 font-semibold">{c}</th>{/each}</tr>
		</thead>
		<tbody role="rowgroup" class="bg-branco sm:[&>tr+tr]:border-t sm:[&>tr]:border-borda sm:[&>tr:hover]:bg-marrom-claro [&_td]:px-4 [&_td]:py-3.5">
			{#if vazia}
				<tr><td colspan={colunas.length} class="!py-10 text-center text-marrom">{vazio}</td></tr>
			{:else}{@render children()}{/if}
		</tbody>
	</table>
</div>

<script lang="ts">
	import type { Snippet } from 'svelte';
	let { aberto = $bindable(false), titulo, children }: { aberto: boolean; titulo: string; children: Snippet } = $props();
	const id = $props.id();
	let dlg: HTMLDialogElement;
	$effect(() => {
		if (aberto && !dlg.open) dlg.showModal();
		if (!aberto && dlg.open) dlg.close();
	});
</script>

<dialog bind:this={dlg} onclose={() => (aberto = false)} aria-labelledby="{id}-titulo"
	class="m-auto max-h-[90dvh] w-[min(32rem,92vw)] overflow-y-auto rounded-[var(--radius-card)] border border-controle bg-branco p-6 text-marrom-escuro shadow-flutuante backdrop:bg-marrom-escuro/60">
	<h2 id="{id}-titulo" class="mb-3 text-xl">{titulo}</h2>
	{@render children()}
</dialog>

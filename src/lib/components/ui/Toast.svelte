<script lang="ts">
	import { toasts, fechar } from '#lib/stores/toast.ts';
	import { CircleCheck, CircleX, X } from 'lucide-svelte';
</script>

<div class="fixed inset-x-3 bottom-24 z-50 flex flex-col gap-2 sm:left-auto sm:w-96 lg:bottom-4" aria-live="polite">
	{#each $toasts as t (t.id)}
		<div role={t.tipo === 'erro' ? 'alert' : 'status'}
			class="fundo-escuro flex items-center gap-3 rounded-md py-2 pr-2 pl-4 text-sm font-semibold text-branco shadow-flutuante {t.tipo === 'erro' ? 'bg-erro' : 'bg-verde-escuro'}">
			{#if t.tipo === 'erro'}<CircleX size={20} class="shrink-0" aria-hidden="true" />{:else}<CircleCheck size={20} class="shrink-0" aria-hidden="true" />{/if}
			<span class="flex-1">{t.texto}</span>
			<button type="button" class="inline-flex size-9 shrink-0 items-center justify-center rounded-md" aria-label="Fechar aviso" onclick={() => fechar(t.id)}><X size={18} aria-hidden="true" /></button>
		</div>
	{/each}
</div>

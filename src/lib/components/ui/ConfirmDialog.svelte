<script lang="ts">
	import { X, Check } from 'lucide-svelte';
	import Modal from './Modal.svelte';
	import Button from './Button.svelte';
	let { aberto = $bindable(false), titulo, mensagem, confirmar = 'Confirmar', onconfirmar }: {
		aberto: boolean; titulo: string; mensagem: string; confirmar?: string; onconfirmar: () => void;
	} = $props();
</script>

<Modal bind:aberto {titulo}>
	<p class="mb-5 text-marrom">{mensagem}</p>
	<div class="acoes flex justify-end gap-2">
		<Button variante="contorno" class="w-full sm:w-auto" onclick={() => (aberto = false)}><X size={18} aria-hidden="true" />Cancelar</Button>
		<Button class="w-full sm:w-auto" onclick={() => { aberto = false; onconfirmar(); }}><Check size={18} aria-hidden="true" />{confirmar}</Button>
	</div>
</Modal>

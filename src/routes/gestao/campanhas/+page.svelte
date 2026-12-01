<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import { campanhas } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { podeEscrever } from '#lib/nav.ts';
	import { data } from '#lib/utils/formato.ts';
	import { Plus, Eye, CircleCheck } from 'lucide-svelte';
	let status = $state('');
	const lista = $derived($campanhas.filter((c) => !status || c.status === status));
</script>

<PageHeader titulo="Campanhas" uc="RF04: Gerenciar Campanhas de Compras · UC04.3">
	{#snippet acoes()}{#if podeEscrever($usuario?.perfil, 'campanhas')}<Button href="/gestao/campanhas/nova"><Plus size={18} aria-hidden="true" />Nova campanha</Button>{/if}{/snippet}
</PageHeader>
<Filtros class="max-w-xs" ativos={[status].filter(Boolean).length}><Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={status} opcoes={['Aberta', 'Em consolidação', 'Em compra', 'Encerrada', 'Cancelada'].map((s) => ({ valor: s, texto: s }))} /></Filtros>
<Table colunas={['Campanha', 'Início', 'Término', 'Insumos', 'Situação', 'Ações']} vazia={lista.length === 0}>
	{#each lista as c}
		<tr><td data-label="Campanha">{c.nome}</td><td data-label="Início">{data(c.dataInicio)}</td><td data-label="Término">{data(c.dataFim)}</td><td data-label="Insumos">{c.itens.length}</td>
			<td data-label="Situação"><Badge status={c.status} /></td><td data-label="Ações"><a class="link" href="/gestao/campanhas/{c.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> {c.nome}</span></a></td></tr>
	{/each}
</Table>

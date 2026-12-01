<script lang="ts">
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { consolidacoes } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { gruposDe, valorGrupos } from '#lib/utils/consolidacao.ts';
	import { nomeCampanha } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import { Plus, Eye } from 'lucide-svelte';
</script>

<PageHeader titulo="Consolidação de pedidos" uc="RF06: Gerenciar Compras Coletivas · UC06.2">
	{#snippet acoes()}{#if $usuario?.perfil === 'gestor'}<Button href="/gestao/consolidacao/nova"><Plus size={18} aria-hidden="true" />Consolidar solicitações</Button>{/if}{/snippet}
</PageHeader>
<Table colunas={['Nº', 'Campanha', 'Data', 'Insumos', 'Valor estimado', 'Situação', 'Ações']} vazia={$consolidacoes.length === 0}>
	{#each $consolidacoes as c}
		{@const g = gruposDe(c)}
		<tr><td data-label="Nº">#{c.id}</td><td data-label="Campanha">{nomeCampanha(c.campanhaId)}</td><td data-label="Data">{data(c.data)}</td><td data-label="Insumos">{g.length}</td>
			<td data-label="Valor estimado">{moeda(valorGrupos(g))}</td><td data-label="Situação"><Badge status={c.status} /></td>
			<td data-label="Ações"><a class="link" href="/gestao/consolidacao/{c.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> consolidação {c.id}</span></a></td></tr>
	{/each}
</Table>

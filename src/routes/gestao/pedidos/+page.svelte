<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import { pedidos, campanhas, cooperados } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { totalPedido, situacaoPedido } from '#lib/utils/regras.ts';
	import { nomeCoop, nomeCampanha } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import { Plus, Eye, CircleCheck, Megaphone, Users } from 'lucide-svelte';
	let camp = $state(''), coop = $state(''), st = $state('');
	const lista = $derived($pedidos.filter((p) => (!camp || p.campanhaId === +camp) && (!coop || p.cooperadoId === +coop) && (!st || situacaoPedido(p) === st)));
</script>

<PageHeader titulo="Pedidos de insumos" uc="RF05: Gerenciar Pedidos de Insumos · UC05.2">
	{#snippet acoes()}{#if $usuario?.perfil === 'gestor'}<Button href="/gestao/pedidos/nova"><Plus size={18} aria-hidden="true" />Registrar pedido</Button>{/if}{/snippet}
</PageHeader>
<Filtros class="sm:grid-cols-3" ativos={[camp, coop, st].filter(Boolean).length}>
	<Select id="fc" icone={Megaphone} label="Campanha" placeholder="Todas" bind:value={camp} opcoes={$campanhas.map((c) => ({ valor: c.id, texto: c.nome }))} />
	<Select id="fo" icone={Users} label="Cooperado" placeholder="Todos" bind:value={coop} opcoes={$cooperados.map((c) => ({ valor: c.id, texto: c.nome }))} />
	<Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={st} opcoes={['Registrado', 'Aprovado/Pago', 'Distribuído', 'Cancelado'].map((s) => ({ valor: s, texto: s }))} />
</Filtros>
<Table colunas={['Nº', 'Cooperado', 'Campanha', 'Data', 'Valor total', 'Situação', 'Ações']} vazia={lista.length === 0}>
	{#each lista as p}
		<tr><td data-label="Nº">#{p.id}</td><td data-label="Cooperado">{nomeCoop(p.cooperadoId)}</td><td data-label="Campanha">{nomeCampanha(p.campanhaId)}</td><td data-label="Data">{data(p.data)}</td>
			<td data-label="Valor total">{moeda(totalPedido(p))}</td><td data-label="Situação"><Badge status={situacaoPedido(p)} /></td>
			<td data-label="Ações"><a class="link" href="/gestao/pedidos/{p.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> pedido {p.id}</span></a></td></tr>
	{/each}
</Table>

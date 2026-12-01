<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { campanhas } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { podeEscrever } from '#lib/nav.ts';
	import { data } from '#lib/utils/formato.ts';
	import { Plus, Eye, CircleCheck, Search, Calendar, Eraser } from 'lucide-svelte';
	let status = $state(''), busca = $state(''), de = $state(''), ate = $state('');
	// o intervalo início–término da campanha precisa cruzar o período informado
	const lista = $derived($campanhas.filter((c) => (!status || c.status === status) && (!busca || c.nome.toLowerCase().includes(busca.trim().toLowerCase())) && (!de || c.dataFim >= de) && (!ate || c.dataInicio <= ate)));
	const limpar = () => { status = busca = de = ate = ''; };
</script>

<PageHeader titulo="Campanhas" uc="RF04: Gerenciar Campanhas de Compras · UC04.3">
	{#snippet acoes()}{#if podeEscrever($usuario?.perfil, 'campanhas')}<Button href="/gestao/campanhas/nova"><Plus size={18} aria-hidden="true" />Nova campanha</Button>{/if}{/snippet}
</PageHeader>
<Filtros class="sm:grid-cols-2 lg:grid-cols-5" ativos={[status, busca, de, ate].filter(Boolean).length}>
	<Input id="fb" icone={Search} label="Buscar" placeholder="Nome da campanha" bind:value={busca} />
	<Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={status} opcoes={['Aberta', 'Em consolidação', 'Em compra', 'Encerrada', 'Cancelada'].map((s) => ({ valor: s, texto: s }))} />
	<Input id="de" icone={Calendar} label="Período – de" type="date" bind:value={de} />
	<Input id="ate" icone={Calendar} label="Período – até" type="date" bind:value={ate} />
	<div class="flex items-end"><Button variante="contorno" onclick={limpar}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
</Filtros>
<Table colunas={['Campanha', 'Início', 'Término', 'Insumos', 'Situação', 'Ações']} vazia={lista.length === 0} vazio="Nenhuma campanha encontrada para os filtros informados.">
	{#each lista as c}
		<tr><td data-label="Campanha">{c.nome}</td><td data-label="Início">{data(c.dataInicio)}</td><td data-label="Término">{data(c.dataFim)}</td><td data-label="Insumos">{c.itens.length}</td>
			<td data-label="Situação"><Badge status={c.status} /></td><td data-label="Ações"><a class="link" href="/gestao/campanhas/{c.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> {c.nome}</span></a></td></tr>
	{/each}
</Table>
<p class="mt-3 text-sm text-marrom" role="status">{lista.length === 1 ? '1 registro' : `${lista.length} registros`}</p>

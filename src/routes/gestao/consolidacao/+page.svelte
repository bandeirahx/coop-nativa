<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import { consolidacoes, campanhas } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { gruposDe, valorGrupos } from '#lib/utils/consolidacao.ts';
	import { nomeCampanha } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import { Plus, Eye, Eraser, Calendar, Megaphone, CircleCheck } from 'lucide-svelte';
	import { podeEscrever } from '#lib/nav.ts';

	let camp = $state(''), st = $state(''), de = $state(''), ate = $state('');
	const lista = $derived($consolidacoes.filter((c) => (!camp || c.campanhaId === +camp) && (!st || c.status === st) && (!de || c.data >= de) && (!ate || c.data <= ate)));
	const limpar = () => { camp = st = de = ate = ''; };
</script>

<PageHeader titulo="Consolidação de pedidos" uc="RF06: Gerenciar Compras Coletivas · UC06.2">
	{#snippet acoes()}{#if podeEscrever($usuario?.perfil, 'consolidacao')}<Button href="/gestao/consolidacao/nova"><Plus size={18} aria-hidden="true" />Consolidar solicitações</Button>{/if}{/snippet}
</PageHeader>
<Filtros class="sm:grid-cols-2 lg:grid-cols-5" ativos={[camp, st, de, ate].filter(Boolean).length}>
	<Select id="fc" icone={Megaphone} label="Campanha" placeholder="Todas" bind:value={camp} opcoes={$campanhas.map((c) => ({ valor: c.id, texto: c.nome }))} />
	<Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={st} opcoes={['Aberta', 'Fechada'].map((s) => ({ valor: s, texto: s }))} />
	<Input id="de" icone={Calendar} label="Período – de" type="date" bind:value={de} />
	<Input id="ate" icone={Calendar} label="Período – até" type="date" bind:value={ate} />
	<div class="flex items-end"><Button variante="contorno" onclick={limpar}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
</Filtros>
<Table colunas={['Nº', 'Campanha', 'Data', 'Insumos', 'Valor estimado', 'Situação', 'Ações']} vazia={lista.length === 0} vazio="Nenhuma consolidação encontrada para os filtros informados.">
	{#each lista as c}
		{@const g = gruposDe(c)}
		<tr><td data-label="Nº">#{c.id}</td><td data-label="Campanha">{nomeCampanha(c.campanhaId)}</td><td data-label="Data">{data(c.data)}</td><td data-label="Insumos">{g.length}</td>
			<td data-label="Valor estimado">{moeda(valorGrupos(g))}</td><td data-label="Situação"><Badge status={c.status} /></td>
			<td data-label="Ações"><a class="link" href="/gestao/consolidacao/{c.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> consolidação {c.id}</span></a></td></tr>
	{/each}
</Table>
<p class="mt-3 text-sm text-marrom" role="status">{lista.length === 1 ? '1 registro' : `${lista.length} registros`}</p>

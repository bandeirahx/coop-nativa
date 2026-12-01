<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from './PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import { usuario } from '#lib/stores/auth.ts';
	import { podeEscrever } from '#lib/nav.ts';
	import { rotuloNovo, type Recurso } from '#lib/recursos.ts';
	import { untrack } from 'svelte';
	import { Plus, Eye, Eraser, Calendar, Search, Filter } from 'lucide-svelte';

	let { r }: { r: Recurso } = $props();
	const itens = $derived(r.store);
	let busca = $state('');
	let filtros = $state<Record<string, string>>(untrack(() => Object.fromEntries((r.filtros ?? []).map((f) => [f.chave, '']))));
	let de = $state('');
	let ate = $state('');

	const lista = $derived(
		($itens as any[]).filter((x) => {
			if (busca && !r.colunas.some((c) => String(c.v(x)).toLowerCase().includes(busca.toLowerCase()))) return false;
			for (const f of r.filtros ?? []) if (filtros[f.chave] && (f.valor ? f.valor(x) : String(x[f.chave])) !== filtros[f.chave]) return false;
			if (r.periodo && de && x[r.periodo] < de) return false;
			if (r.periodo && ate && x[r.periodo] > ate) return false;
			return true;
		})
	);
	const escreve = $derived(podeEscrever($usuario?.perfil, r.slug));
	const limpar = () => { busca = ''; filtros = Object.fromEntries((r.filtros ?? []).map((f) => [f.chave, ''])); de = ate = ''; };
</script>

<PageHeader titulo={r.titulo} uc={r.semUc ? r.rf : `${r.rf} · ${r.uc.consultar}`}>
	{#snippet acoes()}{#if escreve && r.uc.cadastrar}<Button href="/gestao/{r.slug}/nova"><Plus size={18} aria-hidden="true" />{rotuloNovo(r)}</Button>{/if}{/snippet}
</PageHeader>

<Filtros class="sm:grid-cols-2 lg:grid-cols-4" ativos={[busca, de, ate, ...Object.values(filtros)].filter(Boolean).length}>
	<Input id="busca" icone={Search} label="Buscar" placeholder="Digite para buscar" bind:value={busca} />
	{#each r.filtros ?? [] as f}
		<Select id="f-{f.chave}" icone={Filter} label={f.rotulo} placeholder="Todos" opcoes={f.opcoes()} bind:value={filtros[f.chave]} />
	{/each}
	{#if r.periodo}
		<Input id="de" icone={Calendar} label="Período – de" type="date" bind:value={de} />
		<Input id="ate" icone={Calendar} label="Período – até" type="date" bind:value={ate} />
	{/if}
	<div class="flex items-end"><Button variante="contorno" onclick={limpar}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
</Filtros>

<Table legenda={r.titulo} colunas={[...r.colunas.map((c) => c.rotulo), 'Ações']} vazia={lista.length === 0} vazio="Nenhum registro encontrado.">
	{#each lista as x (x.id)}
		<tr>
			{#each r.colunas as c}
				<td data-label={c.rotulo}>{#if c.badge}<Badge status={String(c.v(x))} />{:else}{c.v(x)}{/if}</td>
			{/each}
			<td data-label="Ações"><a href="/gestao/{r.slug}/{x.id}" class="link"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> {r.nome(x)}</span></a></td>
		</tr>
	{/each}
</Table>
<p class="mt-3 text-sm text-marrom" role="status">{lista.length === 1 ? '1 registro' : `${lista.length} registros`}</p>

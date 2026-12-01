<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import { insumos, estoque, movimentacoes } from '#lib/stores/dados.ts';
	import { nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import { movimentar } from '#lib/utils/estoque.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { data } from '#lib/utils/formato.ts';
	import { Search, Eraser, Calendar, TriangleAlert, CircleCheck, ArrowDownToLine, ArrowUpFromLine, Save, X, History, Pencil, Warehouse, ArrowUpDown, MessageSquare, Scale, Sprout } from 'lucide-svelte';

	let aba = $state<'saldos' | 'mov'>('saldos');
	let tipoF = $state(''), insF = $state(''), busca = $state(''), stF = $state(''), de = $state(''), ate = $state('');
	const limparSaldos = () => { busca = stF = ''; };
	const limparMov = () => { tipoF = insF = de = ate = ''; };
	const saldos = $derived($estoque.filter((e) => {
		const baixo = e.qtd < e.minimo;
		return (!busca || nomeInsumo(e.insumoId).toLowerCase().includes(busca.trim().toLowerCase())) && (!stF || (stF === 'baixo' ? baixo : !baixo));
	}));
	let modal = $state(false);
	let ajuste = $state({ insumoId: '' as string | number, novaQtd: '' as string | number, motivo: '' });
	let erros = $state<Record<string, string>>({});
	const movs = $derived([...$movimentacoes].reverse().filter((m) => (!tipoF || m.tipo === tipoF) && (!insF || m.insumoId === +insF) && (!de || m.data >= de) && (!ate || m.data <= ate)));

	function abrirAjuste(id: number, qtd: number) { ajuste = { insumoId: id, novaQtd: qtd, motivo: '' }; erros = {}; modal = true; }
	function salvarAjuste(e: SubmitEvent) {
		e.preventDefault();
		erros = {};
		const atual = $estoque.find((x) => x.insumoId === +ajuste.insumoId)?.qtd ?? 0;
		if (ajuste.novaQtd === '' || Number(ajuste.novaQtd) < 0) erros.novaQtd = 'Informe uma quantidade válida (zero ou mais).';
		if (!ajuste.motivo.trim()) erros.motivo = 'Informe o motivo do ajuste.';
		if (Object.keys(erros).length) return;
		const dif = Number(ajuste.novaQtd) - atual;
		if (dif === 0) return (erros.novaQtd = 'A quantidade informada é igual ao saldo atual.');
		movimentar(dif > 0 ? 'entrada' : 'saida', +ajuste.insumoId, Math.abs(dif), `Ajuste de inventário: ${ajuste.motivo}`, 'Ajuste manual');
		modal = false;
		toast('Quantidade em estoque atualizada.');
	}
</script>

<PageHeader titulo="Estoque" uc="RF09: Gerenciar Estoque · UC09.2 · UC09.3">
	{#snippet acoes()}<Button href="/gestao/estoque/entrada"><ArrowDownToLine size={18} aria-hidden="true" />Registrar entrada</Button>{/snippet}
</PageHeader>
<div class="mb-4 flex flex-wrap gap-x-6 border-b border-borda" role="group" aria-label="Visão do estoque">
	{#each [['saldos', 'Saldos', Warehouse], ['mov', 'Movimentações (RN11)', History]] as const as [id, texto, Icone] (id)}
		<button type="button" aria-pressed={aba === id} class="-mb-px inline-flex min-h-11 items-center gap-2 border-b-4 px-1 font-semibold {aba === id ? 'border-verde-escuro text-verde-escuro' : 'border-transparent text-marrom'}" onclick={() => (aba = id)}><Icone size={18} aria-hidden="true" />{texto}</button>
	{/each}
</div>

{#if aba === 'saldos'}
	<Filtros class="sm:grid-cols-3" ativos={[busca, stF].filter(Boolean).length}>
		<Input id="sb" icone={Search} label="Buscar insumo" placeholder="Digite o nome do insumo" bind:value={busca} />
		<Select id="ss" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={stF} opcoes={[{ valor: 'adequado', texto: 'Adequado' }, { valor: 'baixo', texto: 'Estoque baixo' }]} />
		<div class="flex items-end"><Button variante="contorno" onclick={limparSaldos}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
	</Filtros>
	<Table colunas={['Insumo', 'Saldo', 'Mínimo', 'Situação', 'Ações']} vazia={saldos.length === 0} vazio="Nenhum insumo encontrado para os filtros informados.">
		{#each saldos as e}
			{@const baixo = e.qtd < e.minimo}
			<tr><td data-label="Insumo">{nomeInsumo(e.insumoId)}</td><td data-label="Saldo"><span><strong>{e.qtd}</strong> {unidadeInsumo(e.insumoId)}</span></td><td data-label="Mínimo">{e.minimo}</td>
				<td data-label="Situação">{#if baixo}<span class="inline-flex items-center gap-1 font-semibold text-aviso-texto"><TriangleAlert size={16} aria-hidden="true" />Estoque baixo</span>{:else}<span class="inline-flex items-center gap-1 font-semibold text-verde-escuro"><CircleCheck size={16} aria-hidden="true" />Adequado</span>{/if}</td>
				<td data-label="Ações"><Button variante="contorno" class="!min-h-9" onclick={() => abrirAjuste(e.insumoId, e.qtd)}><Pencil size={16} aria-hidden="true" />Atualizar quantidade<span class="sr-only"> de {nomeInsumo(e.insumoId)}</span></Button></td></tr>
		{/each}
	</Table>
	<p class="mt-3 text-sm text-marrom" role="status">{saldos.length === 1 ? '1 registro' : `${saldos.length} registros`}</p>
	<p class="mt-1 text-xs text-marrom">Entradas ocorrem depois da conferência do recebimento (UC09.1) e saídas pela distribuição (UC10.2).</p>
{:else}
	<Filtros class="sm:grid-cols-2 lg:grid-cols-5" ativos={[tipoF, insF, de, ate].filter(Boolean).length}>
		<Select id="mt" icone={ArrowUpDown} label="Tipo" placeholder="Todos" bind:value={tipoF} opcoes={[{ valor: 'entrada', texto: 'Entrada' }, { valor: 'saida', texto: 'Saída' }]} />
		<Select id="mi" icone={Sprout} label="Insumo" placeholder="Todos" bind:value={insF} opcoes={$insumos.map((i) => ({ valor: i.id, texto: i.nome }))} />
		<Input id="mde" icone={Calendar} label="Período – de" type="date" bind:value={de} />
		<Input id="mate" icone={Calendar} label="Período – até" type="date" bind:value={ate} />
		<div class="flex items-end"><Button variante="contorno" onclick={limparMov}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
	</Filtros>
	<Table colunas={['Identificador', 'Data', 'Tipo', 'Insumo', 'Quantidade', 'Descrição']} vazia={movs.length === 0} vazio="Nenhuma movimentação encontrada para os filtros informados.">
		{#each movs as m}
			<tr><td data-label="Identificador" class="font-mono">{m.id}</td><td data-label="Data">{data(m.data)}</td>
				<td data-label="Tipo"><span class="inline-flex items-center gap-1 font-semibold {m.tipo === 'entrada' ? 'text-verde-escuro' : 'text-aviso-texto'}">{#if m.tipo === 'entrada'}<ArrowDownToLine size={16} aria-hidden="true" />Entrada{:else}<ArrowUpFromLine size={16} aria-hidden="true" />Saída{/if}</span></td>
				<td data-label="Insumo">{nomeInsumo(m.insumoId)}</td><td data-label="Quantidade">{m.quantidade}</td><td data-label="Descrição">{m.descricao}</td></tr>
		{/each}
	</Table>
	<p class="mt-3 text-sm text-marrom" role="status">{movs.length === 1 ? '1 registro' : `${movs.length} registros`}</p>
{/if}

<Modal bind:aberto={modal} titulo="Atualizar quantidade em estoque">
	<form onsubmit={salvarAjuste} novalidate class="flex flex-col gap-4">
		<p class="text-sm text-marrom">Insumo: <strong>{nomeInsumo(+ajuste.insumoId)}</strong>. O ajuste gera uma movimentação com identificador único.</p>
		<Input id="nq" icone={Scale} label="Nova quantidade" type="number" bind:value={ajuste.novaQtd} erro={erros.novaQtd} required />
		<Input id="mo" icone={MessageSquare} label="Motivo do ajuste" bind:value={ajuste.motivo} erro={erros.motivo} required />
		<div class="acoes flex justify-end gap-2"><Button variante="contorno" onclick={() => (modal = false)}><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><Save size={18} aria-hidden="true" />Salvar</Button></div>
	</form>
</Modal>

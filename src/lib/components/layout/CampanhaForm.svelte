<script lang="ts">
	import { goto } from '$app/navigation';
	import { untrack } from 'svelte';
	import PageHeader from './PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { campanhas, insumos, cooperados, pedidos } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { limiteCotas, jaPedido } from '#lib/utils/regras.ts';
	import { nomeCoop, nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import type { Campanha } from '#lib/mock/tipos.ts';
	import { Plus, Trash2, Save, X, Megaphone, Sprout, Calendar, Users, MessageSquare } from 'lucide-svelte';

	let { original }: { original?: Campanha } = $props();
	const editando = untrack(() => !!original);
	// depois que os pedidos são encerrados, insumos e participantes ficam travados (UC04.2)
	const travada = untrack(() => !!original && original.status !== 'Aberta');
	let v = $state(untrack(() => ({
		nome: original?.nome ?? '',
		dataInicio: original?.dataInicio ?? '',
		dataFim: original?.dataFim ?? '',
		itens: original ? original.itens.map((i) => ({ ...i })) : [{ insumoId: '' as any, precoUnit: '' as any, referencia: '' as any }]
	})));
	let participantes = $state<number[]>(untrack(() => original?.participantes.map((p) => p.cooperadoId) ?? []));
	let justificativa = $state('');
	let erros = $state<Record<string, string>>({});
	const opcoesInsumo = $derived($insumos.map((i) => ({ valor: i.id, texto: `${i.nome} (${i.unidade})` })));
	const candidatos = $derived($cooperados.filter((c) => c.status === 'Ativo' || participantes.includes(c.id)));

	/** Cotas de quem já participava são preservadas; quem entra agora leva as cotas atuais. */
	const baseNova = () => participantes.map((id) => ({
		cooperadoId: id,
		cotas: original?.participantes.find((p) => p.cooperadoId === id)?.cotas ?? $cooperados.find((c) => c.id === id)?.qtdCotas ?? 0
	}));
	const itensNovos = () => v.itens.map((i) => ({ insumoId: Number(i.insumoId), precoUnit: Number(i.precoUnit), referencia: Number(i.referencia) }));
	const assinatura = (parts: Campanha['participantes'], itens: Campanha['itens']) =>
		JSON.stringify([parts.map((p) => p.cooperadoId).sort(), itens.map((i) => [i.insumoId, i.referencia]).sort()]);
	const baseMudou = $derived(editando && !travada && assinatura(baseNova(), itensNovos()) !== assinatura(original!.participantes, original!.itens));

	function enviar(e: SubmitEvent) {
		e.preventDefault();
		const er: Record<string, string> = {};
		if (!v.nome.trim()) er.nome = 'Preencha o campo "Nome da campanha".';
		if (!v.dataInicio) er.dataInicio = 'Informe a data de início.';
		if (!v.dataFim) er.dataFim = 'Informe a data de término.';
		else if (v.dataInicio && v.dataFim < v.dataInicio) er.dataFim = 'A data de término não pode ser anterior ao início.';
		if (!travada) {
			if (!v.itens.length) er.itens = 'Adicione ao menos um insumo à campanha.';
			v.itens.forEach((i, n) => {
				if (!i.insumoId) er[`i${n}`] = 'Escolha o insumo.';
				else if (v.itens.findIndex((o) => Number(o.insumoId) === Number(i.insumoId)) !== n) er[`i${n}`] = 'Este insumo já foi adicionado.';
				if (!(Number(i.precoUnit) > 0)) er[`p${n}`] = 'Preço deve ser maior que zero.';
				if (!(Number(i.referencia) > 0)) er[`r${n}`] = 'Quantidade deve ser maior que zero.';
			});
			if (!participantes.length) er.participantes = 'Escolha ao menos um cooperado participante.';
		}
		if (baseMudou && !justificativa.trim()) er.justificativa = 'Informe por que a base da campanha está sendo revisada.';

		const nova: Campanha = {
			id: original?.id ?? 0,
			nome: v.nome.trim(), dataInicio: v.dataInicio, dataFim: v.dataFim,
			status: original?.status ?? 'Aberta',
			itens: travada ? original!.itens : itensNovos(),
			participantes: travada ? original!.participantes : baseNova(),
			revisoes: original?.revisoes ?? []
		};
		// revalida os pedidos já feitos com a base nova (RN10)
		if (baseMudou && !Object.keys(er).length) {
			for (const p of $pedidos.filter((p) => p.campanhaId === original!.id && p.status !== 'Cancelado')) {
				for (const i of p.itens) {
					const limite = limiteCotas(nova, p.cooperadoId, i.insumoId, unidadeInsumo(i.insumoId));
					const pedido = jaPedido($pedidos, p.cooperadoId, p.campanhaId, i.insumoId);
					if (pedido > limite) er.base = `A nova base deixaria ${nomeCoop(p.cooperadoId)} com ${pedido} de ${nomeInsumo(i.insumoId)} pedidos para um limite de ${limite}.`;
				}
			}
		}
		erros = er;
		if (Object.keys(er).length) return toast('Corrija os campos destacados.', 'erro');
		if (baseMudou) nova.revisoes = [...nova.revisoes, { versao: nova.revisoes.length + 2, justificativa: justificativa.trim(), por: $usuario?.nome ?? '—', em: new Date().toISOString() }];

		const { id: _, ...dados } = nova;
		const id = editando ? (campanhas.alterar(original!.id, dados), original!.id) : campanhas.adicionar(dados);
		toast(editando ? 'Campanha atualizada com sucesso.' : 'Campanha criada com sucesso.');
		goto(`/gestao/campanhas/${id}`);
	}
</script>

<PageHeader titulo={editando ? 'Editar campanha' : 'Nova campanha'} uc="RF04: Gerenciar Campanhas de Compras · {editando ? 'UC04.2' : 'UC04.1'}" />
<form onsubmit={enviar} novalidate class="flex max-w-4xl flex-col gap-6">
	<Card titulo="Dados da campanha" icone={Megaphone}>
		<div class="grid gap-4 sm:grid-cols-2">
			<div class="sm:col-span-2"><Input id="nome" icone={Megaphone} label="Nome da campanha" bind:value={v.nome} erro={erros.nome} required /></div>
			<Input id="ini" icone={Calendar} label="Data de início" type="date" bind:value={v.dataInicio} erro={erros.dataInicio} required />
			<Input id="fim" icone={Calendar} label="Data de término" type="date" bind:value={v.dataFim} erro={erros.dataFim} required />
		</div>
	</Card>
	{#if travada}
		<p class="rounded-md bg-aviso-claro p-4 text-sm font-medium text-aviso-texto">Campanha "{original?.status}": só nome e datas podem mudar, para não afetar pedidos, consolidações e compras.</p>
	{:else}
		<Card titulo="Insumos e quantidade de referência" icone={Sprout}>
			{#if erros.itens}<p role="alert" class="mb-3 text-sm font-medium text-erro">{erros.itens}</p>{/if}
			<div class="flex flex-col gap-4">
				{#each v.itens as item, n}
					<div class="grid items-start gap-3 border-b border-borda pb-4 sm:grid-cols-[2fr_1fr_1fr_auto]">
						<Select id="ins{n}" label="Insumo" bind:value={item.insumoId} opcoes={opcoesInsumo} erro={erros[`i${n}`]} />
						<Input id="pre{n}" label="Preço unitário (R$)" type="number" step="0.01" bind:value={item.precoUnit} erro={erros[`p${n}`]} />
						<Input id="ref{n}" label="Quantidade de referência" type="number" bind:value={item.referencia} erro={erros[`r${n}`]} dica="Total da campanha (RN10)" />
						<div class="sm:pt-7"><Button variante="contorno" onclick={() => v.itens.splice(n, 1)} aria-label="Remover insumo {n + 1}"><Trash2 size={18} aria-hidden="true" /></Button></div>
					</div>
				{/each}
			</div>
			<div class="mt-4"><Button variante="contorno" onclick={() => v.itens.push({ insumoId: '' as any, precoUnit: '' as any, referencia: '' as any })}><Plus size={16} aria-hidden="true" />Adicionar insumo</Button></div>
		</Card>
		<Card titulo="Cooperados participantes" icone={Users}>
			<fieldset>
				<legend class="mb-3 text-sm text-marrom">As cotas de cada participante são registradas agora e definem o limite dele (RN10).</legend>
				{#if erros.participantes}<p role="alert" class="mb-3 text-sm font-medium text-erro">{erros.participantes}</p>{/if}
				<div class="grid gap-2 sm:grid-cols-2">
					{#each candidatos as c (c.id)}
						<label class="flex min-h-11 items-center gap-3 rounded-md border border-borda px-3"><input type="checkbox" class="size-5" value={c.id} bind:group={participantes} />
							<span>{c.nome} · {original?.participantes.find((p) => p.cooperadoId === c.id)?.cotas ?? c.qtdCotas} cotas</span></label>
					{/each}
				</div>
			</fieldset>
			<div class="mt-3"><Button variante="contorno" onclick={() => (participantes = candidatos.map((c) => c.id))}><Users size={16} aria-hidden="true" />Marcar todos</Button></div>
		</Card>
		{#if baseMudou}
			<Card>
				{#if erros.base}<p role="alert" class="mb-3 rounded-md bg-erro-claro p-3 text-sm font-medium text-erro">{erros.base}</p>{/if}
				<Input id="just" icone={MessageSquare} label="Justificativa da revisão da base" bind:value={justificativa} erro={erros.justificativa} required />
			</Card>
		{/if}
	{/if}
	<div class="acoes flex justify-end gap-3"><Button variante="contorno" href="/gestao/campanhas"><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><Save size={18} aria-hidden="true" />Salvar campanha</Button></div>
</form>

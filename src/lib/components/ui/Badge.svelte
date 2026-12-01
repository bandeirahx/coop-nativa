<script lang="ts">
	import { Layers, ShoppingCart, ClipboardList, Warehouse, DoorOpen, DoorClosed, Clock, BadgeCheck, PackageCheck, Ban, CircleCheck, CircleMinus, Bookmark, ClipboardCheck, Lock } from 'lucide-svelte';
	export type Status = 'Aberta' | 'Encerrada' | 'Registrado' | 'Pendente' | 'Aprovado/Pago' | 'Distribuído' | 'Cancelado';
	let { status }: { status: Status | string } = $props();
	const ok = 'bg-verde-claro text-verde-escuro border-verde';
	const neutro = 'bg-marrom-claro text-marrom border-borda';
	const espera = 'bg-aviso-claro text-aviso-texto border-aviso';
	// ícone + texto + cor: a situação não depende só da cor
	const estilos: Record<string, { c: string; i: typeof Clock }> = {
		Aberta: { c: ok, i: DoorOpen },
		Encerrada: { c: neutro, i: DoorClosed },
		Registrado: { c: espera, i: Clock },
		Pendente: { c: espera, i: Clock },
		'Aprovado/Pago': { c: ok, i: BadgeCheck },
		Distribuído: { c: 'bg-marrom text-branco border-transparent', i: PackageCheck },
		Cancelado: { c: 'bg-erro-claro text-erro border-erro', i: Ban },
		Ativo: { c: ok, i: CircleCheck },
		Inativo: { c: neutro, i: CircleMinus },
		Disponível: { c: ok, i: CircleCheck },
		Reservada: { c: espera, i: Bookmark },
		Registrada: { c: espera, i: ClipboardCheck },
		Recebida: { c: ok, i: PackageCheck },
		Fechada: { c: neutro, i: Lock },
		'Em consolidação': { c: espera, i: Layers },
		'Em compra': { c: espera, i: ShoppingCart },
		Cancelada: { c: 'bg-erro-claro text-erro border-erro', i: Ban },
		'Pendente de conferência': { c: espera, i: ClipboardList },
		Conferido: { c: espera, i: ClipboardCheck },
		'Lançado no estoque': { c: ok, i: Warehouse },
		'Recebida parcialmente': { c: espera, i: PackageCheck },
		'Em preparação': { c: espera, i: PackageCheck },
		Concluído: { c: ok, i: CircleCheck }
	};
	const m = $derived(estilos[status] ?? estilos.Encerrada);
</script>

<span class="inline-flex items-center gap-1 whitespace-nowrap rounded border px-2 py-0.5 text-xs font-semibold {m.c}"><m.i size={14} aria-hidden="true" />{status}</span>

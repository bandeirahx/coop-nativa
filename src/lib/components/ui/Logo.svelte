<script lang="ts">
	// Logo da Nativa em duas versões; o CSS (layout.css) mostra a que combina com o tema.
	// Use `sobreEscuro` quando o fundo for sempre escuro (ex.: rodapé).
	let { class: classe = '', sobreEscuro = false, rotulo = 'Nativa Coop' }: { class?: string; sobreEscuro?: boolean; rotulo?: string } = $props();
</script>

<span class="logo {classe}" class:logo-sobre-escuro={sobreEscuro}>
	<img src="/logo-claro.png" alt={rotulo} width="883" height="160" class="logo-claro" />
	<img src="/logo-escuro.png" alt={rotulo} width="874" height="160" class="logo-escuro" />
</span>

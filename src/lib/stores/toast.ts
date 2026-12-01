import { writable } from 'svelte/store';

export type ToastMsg = { id: number; texto: string; tipo: 'sucesso' | 'erro' };
export const toasts = writable<ToastMsg[]>([]);
let seq = 0;

export const fechar = (id: number) => toasts.update((l) => l.filter((t) => t.id !== id));

export function toast(texto: string, tipo: ToastMsg['tipo'] = 'sucesso') {
	const id = ++seq;
	toasts.update((l) => [...l, { id, texto, tipo }]);
	// erros ficam mais tempo na tela para dar tempo de ler
	setTimeout(() => fechar(id), tipo === 'erro' ? 10000 : 6000);
}

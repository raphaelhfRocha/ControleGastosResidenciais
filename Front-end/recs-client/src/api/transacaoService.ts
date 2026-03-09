import type { Transacao } from "../types/Transacao";
import { api } from "./api";

export const getAllTransacoes = async (): Promise<Transacao[]> => {
    const response = await api.get<Transacao[]>("/transacao");
    console.log("Lista de transações: ", response.data);
    return response.data;
}

export const cadastrarTransacao = async (transacao: Transacao): Promise<Transacao> => {
    const response = await api.post<Transacao>("/transacao", transacao);
    console.log("Transação cadastrada: ", response.data);
    return response.data;
}
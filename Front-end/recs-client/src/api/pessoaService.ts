import type { Pessoa } from "../types/Pessoa";
import { api } from "./api";

export const getAllPessoas = async (): Promise<Pessoa[]> => {
    const response = await api.get<Pessoa[]>("/pessoa");
    console.log("Dados disponíveis: ", response.data);
    return response.data;
}

export const cadastrarPessoa = async (pessoa: Pessoa): Promise<Pessoa> => {
    const response = await api.post<Pessoa>("/pessoa", pessoa);
    console.log("Dado cadastrado: ", response.data)
    return response.data
}

export const editarPessoa = async (id: number, pessoa: Pessoa): Promise<Pessoa> => {
    const response = await api.put<Pessoa>(`/pessoa/${id}`, pessoa);
    console.log("Dado(s) alterado(o): ", response.data);
    return response.data;
}

export const excluirPessoa = async (id: number): Promise<void> => {
    const response = await api.delete<void>(`/pessoa/${id}`);
    console.log("Dado excluído: ", response.data);
    return response.data;
}
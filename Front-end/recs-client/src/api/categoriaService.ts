import type { Categoria } from "../types/Categoria";
import { api } from "./api";

export const getAllCategorias = async (): Promise<Categoria[]> => {
    const response = await api.get<Categoria[]>("/categoria");
    console.log("Lista de categorias: ", response.data);
    return response.data;
}

export const cadastrarCategoria = async (categoria: Categoria): Promise<Categoria> => {
    const response = await api.post<Categoria>("/categoria", categoria);
    console.log("Categoria cadastrada: ", response.data);
    return response.data
}
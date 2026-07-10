import { create } from "zustand";
import { MostrarEmpresa, supabase, ContarUsuariosXempresa, ActualizarEmpresa } from "../index";

export const useEmpresaStore = create((set, get) => ({
    contadorusuarios: 0,
    dataempresa: null,
    idusuario: null,
    mostrarEmpresa: async (p) => {
        const response = await MostrarEmpresa(p);
        set({ dataempresa: response.empresa, idusuario: p.idusuario });
        return response.empresa;
    },
    editarEmpresa: async (p) => {
        await ActualizarEmpresa(p);
        const { idusuario } = get();
        const response = await MostrarEmpresa({ idusuario });
        set({ dataempresa: response.empresa });
    },
    contarusuariosXempresa : async (p) => {
        const response = await ContarUsuariosXempresa(p);
        set({contadorusuarios : response});
        return response;
    }
}));
import { useQuery } from "@tanstack/react-query";
import { BloqueoPagina, CategoriasTemplate, SpinnerLoader, useCategoriasStore, useEmpresaStore, useUsuariosStore } from "../index";
export function Categorias() {
  const {datapermisos} = useUsuariosStore();
  const statePermisos = datapermisos.some((objeto)=>objeto.modulos.nombre.includes("Categoria de productos"))
  const {mostrarcategorias, datacategorias, buscarcategorias, buscador} = useCategoriasStore();
  const {dataempresa} = useEmpresaStore();
  const {isLoading, error} = useQuery({queryKey : ["Mostrar Categorias", {id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarcategorias({id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  const {data:buscardata} = useQuery({queryKey : ["Buscar Categorias", {id_empresa: dataempresa?.id, descripcion: buscador}]
    ,queryFn:()=>buscarcategorias({id_empresa: dataempresa?.id, descripcion: buscador}),
  enabled : dataempresa?.id!=null});
  if (statePermisos == false){
    return <BloqueoPagina/>;
  } 
  if (isLoading) {
    return <SpinnerLoader/>;
  }if (error) {
    return <span>Error... </span>
  }
  return (<CategoriasTemplate data={datacategorias}/>);
}

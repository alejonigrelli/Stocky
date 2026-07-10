import { useQuery } from "@tanstack/react-query";
import { BloqueoPagina, MarcaTemplate, SpinnerLoader, useEmpresaStore, useMarcaStore, useUsuariosStore } from "../index";
export function Marca() {
  const {datapermisos} = useUsuariosStore();
  const statePermisos = datapermisos.some((objeto)=>objeto.modulos.nombre.includes("Marca de productos"))
  const {mostrarMarca, datamarca, buscarMarca, buscador} = useMarcaStore();
  const {dataempresa} = useEmpresaStore();
  const {isLoading, error} = useQuery({queryKey : ["Mostrar Marca", {id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarMarca({id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  const {data:buscardata} = useQuery({queryKey : ["Buscar Marca", {id_empresa: dataempresa?.id, descripcion: buscador}]
    ,queryFn:()=>buscarMarca({id_empresa: dataempresa?.id, descripcion: buscador}),
  enabled : dataempresa?.id!=null});
  if (statePermisos == false){
    return <BloqueoPagina/>;
  } 
  if (isLoading) {
    return <SpinnerLoader/>;
  }if (error) {
    return <span>Error... </span>
  }
  return (<MarcaTemplate data={datamarca}/>);
}

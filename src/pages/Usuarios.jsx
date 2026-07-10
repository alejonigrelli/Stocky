import { useQuery } from "@tanstack/react-query";
import { UsuariosTemplate, SpinnerLoader, useEmpresaStore, useUsuariosStore, BloqueoPagina } from "../index";
export function Usuarios() {
  const {mostrarModulos, mostrarusuariosTodos, datausuarios,  buscarusuarios, buscador, datapermisos} = useUsuariosStore();
  const statePermisos = datapermisos.some((objeto)=>objeto.modulos.nombre.includes("Personal"))
  const {dataempresa} = useEmpresaStore();
  const {isLoading, error} = useQuery({queryKey : ["Mostrar Usuarios", {_id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarusuariosTodos({_id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  const {data:buscardata} = useQuery({queryKey : ["Buscar Usuarios", {_id_empresa: dataempresa?.id, buscador: buscador}]
    ,queryFn:()=>buscarusuarios({_id_empresa: dataempresa?.id, buscador: buscador}),
  enabled : dataempresa?.id!=null});
  const { data:datamodulos } = useQuery({
    queryKey : ["Mostrar modulos"],
    queryFn:mostrarModulos,
  });
  if (statePermisos == false){
    return <BloqueoPagina/>;
  }    
  if (isLoading) {
    return <SpinnerLoader/>;
  }if (error) {
    return <span>Error... </span>
  }
  return (<UsuariosTemplate data={datausuarios}/>);
}

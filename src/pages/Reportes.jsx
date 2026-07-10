import { useQuery } from "@tanstack/react-query";
import { BloqueoPagina, MarcaTemplate, ReportesTemplate, SpinnerLoader, useEmpresaStore, useKardexStore, useMarcaStore, useUsuariosStore } from "../index";
export function Reportes() {
  const {datapermisos} = useUsuariosStore();
  const statePermisos = datapermisos.some((objeto)=>objeto.modulos.nombre.includes("Kardex"))
  
  const {mostrarkardex, datakardex, buscarkardex, buscador} = useKardexStore();
  const {dataempresa} = useEmpresaStore();
  const {isLoading, error} = useQuery({queryKey : ["Mostrar Kardex", {_id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarkardex({_id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  if (statePermisos == false){
    return <BloqueoPagina/>;
  } 
  if (isLoading) {
    return <SpinnerLoader/>;
  }if (error) {
    return <span>Error... </span>
  }
  return (<ReportesTemplate/>);
}

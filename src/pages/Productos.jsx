import { useQuery } from "@tanstack/react-query";
import { ProductosTemplate, SpinnerLoader, useEmpresaStore, useProductosStore, useMarcaStore, useCategoriasStore, useUsuariosStore, BloqueoPagina} from "../index";
export function Productos() {
  const {datapermisos} = useUsuariosStore();
  const statePermisos = datapermisos.some((objeto)=>objeto.modulos.nombre.includes("Productos"))
  const {mostrarMarca} = useMarcaStore();
  const {mostrarcategorias} = useCategoriasStore();
  const {mostrarproductos, dataproductos, buscarproductos, buscador} = useProductosStore();
  const {dataempresa} = useEmpresaStore();
  const {isLoading, error} = useQuery({queryKey : ["Mostrar Productos", {_id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarproductos({_id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  const {data:buscardata} = useQuery({queryKey : ["Buscar Productos", {id_empresa: dataempresa?.id, descripcion: buscador}]
    ,queryFn:()=>buscarproductos({_id_empresa: dataempresa?.id, buscador: buscador}),
  enabled : dataempresa?.id!=null});
  const {data:datamarcas} = useQuery({queryKey : ["Mostrar Marca", {id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarMarca({id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  const {data:datacategorias} = useQuery({queryKey : ["Mostrar Categorias", {id_empresa: dataempresa?.id}]
    ,queryFn:()=>mostrarcategorias({id_empresa: dataempresa?.id}),
    enabled : dataempresa?.id != null,});
  if (statePermisos == false){
    return <BloqueoPagina/>;
  } 
  if (isLoading) {
    return <SpinnerLoader/>;
  }if (error) {
    return <span>Error... </span>
  }
  return (<ProductosTemplate data={dataproductos}/>);
}

import { EmpresaTemplate, BloqueoPagina, useUsuariosStore } from "../index";

export function Empresa() {
  const { datapermisos } = useUsuariosStore();
  const statePermisos = datapermisos.some((objeto) => 
    objeto.modulos.nombre.includes("Tu empresa") || objeto.modulos.nombre.includes("Empresa")
  );

  if (!statePermisos) {
    return <BloqueoPagina />;
  }

  return <EmpresaTemplate />;
}

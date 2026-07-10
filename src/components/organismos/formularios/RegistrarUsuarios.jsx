import { useEffect, useState } from "react";
import styled from "styled-components";
import { v } from "../../../styles/variables";
import { InputText, Btnsave, ContainerSelector, Selector, useMarcaStore, ListaGenerica, useCategoriasStore, TipoDocData, TipouserData, ListaModulos, useUsuariosStore } from "../../../index";
import { set, useForm } from "react-hook-form";
import { useEmpresaStore } from "../../../store/EmpresaStore";
import {Device} from "../../../styles/breackpoints";
import { useQuery } from "@tanstack/react-query";
export function RegistrarUsuarios({ onClose, dataSelect, accion }) {
  const {isLoading} = useQuery({queryKey : ["Mostrar permisosEdit",{id_usuario:dataSelect.id}],queryFn:()=>mostrarpermisosEdit({id_usuario:dataSelect.id})});
  const { insertarusuarios, editarusuarios, mostrarpermisosEdit } = useUsuariosStore();
  const {dataempresa } = useEmpresaStore();
  const [stateTipodoc, setStateTipodoc] = useState(false);
  const [stateTipouser, setStateTipouser] = useState(false);
  const [openRegistroMarca, setOpenRegistroMarca] = useState(false);
  const [openRegistroCategoria, setOpenRegistroCategoria] = useState(false);
  const [subaccion, setAccion] = useState("");
  const [tipodoc, setTipodoc] = useState({icono: "", descripcion: "Otros"});
  const [tipouser, setTipouser] = useState({icono: "", descripcion: "empleado"});
  const [checkboxs, setCheckboxs] = useState([]);
  const nuevoRegistroMarca = () => {
    setOpenRegistroMarca(!openRegistroMarca);
    setAccion("Nuevo");
  }
  const nuevoRegistroCategoria = () => {
    setOpenRegistroCategoria(!openRegistroCategoria);
    setAccion("Nuevo");
  }
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  async function insertar(data) {
    if (accion === "Editar") {
      const p = {
        id:dataSelect.id,
        nombres: data.nombres,
        nro_doc: data.nro_doc,
        telefono: data.telefono,
        direccion: data.direccion,
        tipouser: tipouser.descripcion,
        tipodoc: tipodoc.descripcion
      };
      await editarusuarios(p, checkboxs, dataempresa.id);
      onClose();
    } else {
      const p = {
        nombres: data.nombres,
        correo: data.correo,
        nro_doc: data.nro_doc,
        telefono: data.telefono,
        direccion: data.direccion,
        tipouser: tipouser.descripcion,
        tipodoc: tipodoc.descripcion,
        id_empresa: dataempresa.id
      };
      const parametrosAuth = {
        correo: data.correo,
        pass: data.pass
      };
      await insertarusuarios(parametrosAuth, p, checkboxs);
      onClose();
    }
  }
  useEffect(() => {
    if (accion === "Editar") {
      setTipodoc({icono: "", descripcion: dataSelect.tipodoc});
      setTipouser({icono: "", descripcion: dataSelect.tipouser});
    }
  }, []);
  if(isLoading){
    return <div>Loading...</div>;
  }
  return (
    <Container>
      <div className="sub-contenedor">
        <div className="headers">
          <section>
            <h1>
              {accion == "Editar" ? "Editar usuario" : "Registrar nuevo Usuario"}
            </h1>
          </section>

          <section>
            <span onClick={onClose}>x</span>
          </section>
        </div>

        <form className="formulario" onSubmit={handleSubmit(insertar)}>
          <section className="seccion1">
            {
              accion != "Editar" ? (
              <article>
                <InputText icono={<v.icononombre />}>
                  <input
                    className="form__field"
                    defaultValue={dataSelect.correo}
                    type="text"
                    placeholder=""
                    {...register("correo", {
                      required: true,
                    })}
                  />
                  <label className="form__label">Email</label>
                  {errors.correo?.type === "required" && disabled && <p>Campo requerido</p>}
                </InputText>
              </article>): (<span className="form__field disabled">{dataSelect.correo}</span>)    
            }
            
            {
              accion !="Editar" ?(
              <article>
                <InputText icono={<v.icononombre />}>
                  <input
                    className="form__field"
                    defaultValue={dataSelect.pass}
                    type="text"
                    placeholder=""
                    {...register("pass", {
                      required: true,
                      minLength: 6,
                    })}
                  />
                  <label className="form__label">Password</label>
                  {errors.pass?.type === "required" && <p>Campo requerido</p>}
                  {errors.pass?.type === "minLength" && <p>La contraseña debe tener al menos 6 caracteres</p>}
                </InputText>
              </article>):(null)
            }
            <article>
              <InputText icono={<v.icononombre />}>
                <input
                  className="form__field"
                  defaultValue={dataSelect.nombres}
                  type="text"
                  placeholder=""
                  {...register("nombres", {
                    required: true,
                  })}
                />
                <label className="form__label">User name</label>
                {errors.nombres?.type === "required" && <p>Campo requerido</p>}
              </InputText>
            </article>
            <ContainerSelector>
              <label>Tipo Doc: </label>
              <Selector 
                color="#fc6027"
                texto1="● "
                texto2={tipodoc.descripcion}
                funcion={()=>setStateTipodoc(!stateTipodoc)}/>
              {stateTipodoc && (<ListaGenerica bottom="-260px" scroll="scroll" data={TipoDocData} funcion={(p)=>setTipodoc(p)} setState={()=>setStateTipodoc(!stateTipodoc)}/>)}
            </ContainerSelector>
            <article>
              <InputText icono={<v.icononombre />}>
                <input
                  className="form__field"
                  defaultValue={dataSelect?.nro_doc}
                  type="text"
                  inputMode="numeric"
                  maxLength={15}
                  placeholder=""
                  {...register("nro_doc", {
                    required: true,
                  })}
                  onInput={(e) => {
                    e.target.value = e.target.value.replace(/[^0-9]/g, "");
                  }}
                />
                <label className="form__label">Numero de documento</label>
                {errors.nro_doc?.type === "required" && <p>Campo requerido</p>}
              </InputText>
            </article>
            <article>
              <InputText icono={<v.icononombre />}>
                <input
                  className="form__field"
                  defaultValue={dataSelect.telefono}
                  type="text"
                  placeholder=""
                  {...register("telefono", {
                    required: true,
                  })}
                />
                <label className="form__label">Telefono</label>
                {errors.telefono?.type === "required" && <p>Campo requerido</p>}
              </InputText>
            </article>
            <article>
              <InputText icono={<v.iconocodigobarras />}>
                <input
                  className="form__field"
                  defaultValue={dataSelect.direccion}
                  type="text"
                  placeholder=""
                  {...register("direccion", {
                    required: true,
                  })}
                />
                <label className="form__label">Direccion</label>

                {errors.direccion?.type === "required" && (
                  <p>Campo requerido</p>
                )}
              </InputText>
            </article>
          </section>
          <section className="seccion2">
            <ContainerSelector>
              <label>Tipo User: </label>
              <Selector 
                color="#fc6027"
                texto1="● "
                texto2={tipouser.descripcion}
                funcion={()=>setStateTipouser(!stateTipouser)}/>
              {stateTipouser && (<ListaGenerica bottom="-260px" scroll="scroll" data={TipouserData} funcion={(p)=>setTipouser(p)} setState={()=>setStateTipouser(!stateTipouser)}/>)}
            </ContainerSelector>
            PERMISOS: 🔑
            <ListaModulos checkboxs={checkboxs} setCheckboxs={setCheckboxs} accion={accion}/>


          </section>
            <div className="btnguardarContent">
              <Btnsave
                icono={<v.iconoguardar />}
                titulo="Guardar"
                bgcolor="#ef552b"
              />
            </div>
        </form>
        
      </div>
    </Container>
  );
}
const Container = styled.div`
  transition: 0.5s;
  top: 0;
  left: 0;
  position: fixed;
  background-color: rgba(10, 9, 9, 0.5);
  display: flex;
  width: 100%;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  z-index: 1000;

  .sub-contenedor {
    width: 100%;
    max-width: 90%;
    border-radius: 20px;
    background: ${({ theme }) => theme.bgtotal};
    box-shadow: -10px 15px 30px rgba(10, 9, 9, 0.4);
    padding: 13px 36px 20px 36px;
    z-index: 100;
    height: 90vh;
    overflow-y: auto;
    overflow-x: hidden;
    &::-webkit-scrollbar {
      width: 6px;
      border-radius: 10px;
    }
    &::-webkit-scrollbar-thumb {
      background: #484848;
      border-radius: 10px;
    }

    .headers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      h1 {
        font-size: 20px;
        font-weight: 500;
      }
      span {
        font-size: 20px;
        cursor: pointer;
      }
    }
    .formulario {
      display: grid;
      gap: 15px;
      @media ${Device.tablet}{
        grid-template-columns: repeat(2, 1fr);
      }
      section {
        gap: 20px;
        display: flex;
        flex-direction: column;
      }
      .btnguardarContent{
        display: flex;
        justify-content: center;
        grid-column: 1;
        @media {Device.tablet}{
          grid-column: 2;
        }     
      }
    }
  }
  .form__field {
    font-family: inherit;
    width: 100%;
    border: none;
    border-bottom: 2px solid #9b9b9b;
    outline: 0;
    font-size: 17px;
    color: ${(props)=>props.theme.text};
    padding: 7px 0;
    background: transparent;
    transition: border-color 0.2s;
    &.disabled {
      background: rgba(255, 255, 255, 0.04);
      color: #a0a0a0;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 10px 12px;
      margin-top: 8px;
      transition: all 0.2s ease;
    }
  }
`;

const ContentTitle = styled.div`
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 20px;
  svg {
    font-size: 25px;
  }
  input {
    border: none;
    outline: none;
    background: transparent;
    padding: 2px;
    width: 40px;
    font-size: 28px;
  }
`;
const ContainerEmojiPicker = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;
import { useState } from "react";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import { v } from "../../../styles/variables";
import { InputText, Btnsave, useEmpresaStore } from "../../../index";
import Swal from "sweetalert2";

export function EditarEmpresa({ onClose }) {
  const { dataempresa, editarEmpresa } = useEmpresaStore();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: dataempresa?.nombre ?? "",
      simbolomoneda: dataempresa?.simbolomoneda ?? "",
    },
  });

  async function guardar(data) {
    setIsLoading(true);
    try {
      await editarEmpresa({ id: dataempresa.id, ...data });
      Swal.fire({ icon: "success", title: "¡Empresa actualizada!", timer: 1500, showConfirmButton: false });
      onClose();
    } catch (e) {
      Swal.fire({ icon: "error", title: "Error", text: e.message });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <div className="sub-contenedor">
        <div className="headers">
          <section>
            <h1>Editar empresa</h1>
          </section>
          <section>
            <span onClick={onClose}>x</span>
          </section>
        </div>

        <form className="formulario" onSubmit={handleSubmit(guardar)}>
          <section>
            <article>
              <InputText icono={<v.iconoempresa />}>
                <input
                  className="form__field"
                  type="text"
                  placeholder=""
                  {...register("nombre", { required: true })}
                />
                <label className="form__label">Nombre de la empresa</label>
                {errors.nombre?.type === "required" && <p>Campo requerido</p>}
              </InputText>
            </article>
            <article>
              <InputText icono={<v.iconoprecioventa />}>
                <input
                  className="form__field"
                  type="text"
                  placeholder=""
                  maxLength={3}
                  {...register("simbolomoneda", { required: true })}
                />
                <label className="form__label">Símbolo de moneda (ej: $, €)</label>
                {errors.simbolomoneda?.type === "required" && <p>Campo requerido</p>}
              </InputText>
            </article>
            <div className="btnguardarContent">
              <Btnsave
                icono={<v.iconoguardar />}
                titulo="Guardar"
                bgcolor="#ef552b"
                isLoading={isLoading}
              />
            </div>
          </section>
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
    width: 450px;
    max-width: 90%;
    border-radius: 20px;
    background: ${({ theme }) => theme.bgtotal};
    box-shadow: -10px 15px 30px rgba(10, 9, 9, 0.4);
    padding: 13px 36px 28px 36px;
    z-index: 100;

    .headers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;

      h1 {
        font-size: 20px;
        font-weight: 500;
      }
      span {
        font-size: 20px;
        cursor: pointer;
      }
    }

    .formulario section {
      gap: 20px;
      display: flex;
      flex-direction: column;
    }

    .btnguardarContent {
      display: flex;
      justify-content: flex-end;
      margin-top: 8px;
    }
  }
`;

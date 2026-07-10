import styled from "styled-components";
import { useUsuariosStore } from "../../store/UsuariosStore";
import { useEffect, useState } from "react";

export function ListaModulos({ checkboxs, setCheckboxs, accion }) {
  const { datamodulos, datapermisosEdit } = useUsuariosStore();
  const [isChecked, setisChecked] = useState(true);

  useEffect(() => {
    if (accion == "Editar") {
      let allDocs = [];
      datamodulos.map((element) => {
        const statePermiso = datapermisosEdit?.some((objeto) =>
          objeto.modulos.nombre.includes(element.nombre)
        );

        if (statePermiso) {
          allDocs.push({ ...element, check: true });
        } else {
          allDocs.push({ ...element, check: false });
        }
      });
      setCheckboxs(allDocs);
    } else {
      setCheckboxs(datamodulos);
    }
  }, [datapermisosEdit]);

  const handlecheckbox = (id) => {
    setCheckboxs((prev) => {
      return prev?.map((item) => {
        if (item.id === id) {
          return { ...item, check: !item.check };
        } else {
          return { ...item };
        }
      });
    });
  };

  const seleccionar = (e) => {
    let check = e.target.checked;
    setisChecked(check);
  };

  return (
    <Container>
      {checkboxs?.map((item, index) => {
        return (
          <div
            className="content"
            key={index}
            onClick={() => handlecheckbox(item.id)}
          >
            <div className="checkbox-wrapper-46">
              <input
                type="checkbox"
                checked={item.check}
                onChange={(e) => seleccionar(e)}
                className="inp-cbx"
              />
              <div className="cbx">
                <span>
                  <svg viewBox="0 0 12 10" height="10px" width="12px">
                    <polyline points="1.5 6 4.5 9 10.5 1"></polyline>
                  </svg>
                </span>
              </div>
            </div>

            <span>{item.nombre}</span>
          </div>
        );
      })}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  border: 2px dashed #414244;
  border-radius: 15px;
  padding: 20px;
  gap: 15px;

  .content {
    display: flex;
    align-items: center;
    gap: 20px;
    cursor: pointer;
  }

  .checkbox-wrapper-46 {
    position: relative;
  }

  .checkbox-wrapper-46 input[type="checkbox"] {
    position: absolute;
    opacity: 0;
    width: 22px;
    height: 22px;
    margin: 0;
    cursor: pointer;
  }

  .checkbox-wrapper-46 .cbx span:first-child {
    position: relative;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    border: 2px solid rgb(255, 102, 0);
    display: inline-block;
    transition: all 0.2s ease;
  }

  .checkbox-wrapper-46 .cbx span:first-child svg {
    position: absolute;
    top: 4px;
    left: 3px;
    fill: none;
    stroke: white;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 16px;
    stroke-dashoffset: 16px;
    transition: all 0.3s ease;
  }

  .checkbox-wrapper-46 input:checked + .cbx span:first-child {
    background: linear-gradient(
      135deg,
      rgb(255, 212, 59) 0%,
      rgb(255, 102, 0) 100%
    );
    border-color: rgb(255, 212, 59);
    box-shadow: -3px -3px 15px rgba(255, 212, 59, 0.7),
      3px 3px 15px rgba(255, 102, 0, 0.7);
  }

  .checkbox-wrapper-46 input:checked + .cbx span:first-child svg {
    stroke-dashoffset: 0;
  }
`;
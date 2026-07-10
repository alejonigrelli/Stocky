import styled from "styled-components";
import { Header, useEmpresaStore } from "../../index";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { FaBuilding, FaUsers, FaEdit, FaSave } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";

export function EmpresaTemplate() {
  const [state, setState] = useState(false);
  const [editando, setEditando] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { dataempresa, contadorusuarios, editarEmpresa } = useEmpresaStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      nombre: dataempresa?.nombre ?? "",
      simbolomoneda: dataempresa?.simbolomoneda ?? "",
    },
  });

  const iniciarEdicion = () => {
    reset({ nombre: dataempresa?.nombre ?? "", simbolomoneda: dataempresa?.simbolomoneda ?? "" });
    setEditando(true);
  };

  const cancelarEdicion = () => setEditando(false);

  async function guardar(data) {
    setIsLoading(true);
    try {
      await editarEmpresa({ id: dataempresa.id, ...data });
      Swal.fire({ icon: "success", title: "¡Empresa actualizada!", timer: 1500, showConfirmButton: false });
      setEditando(false);
    } catch (e) {
      Swal.fire({ icon: "error", title: "Error", text: e.message });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <header className="header">
        <Header stateConfig={{ state, setState: () => setState(!state) }} />
      </header>

      <section className="page-content">
        <div className="page-header">
          <div className="page-title">
            <FaBuilding className="page-icon" />
            <div>
              <h1>Tu Empresa</h1>
              <p>Configuración básica de tu empresa</p>
            </div>
          </div>
          {!editando && (
            <button className="btn-edit" onClick={iniciarEdicion}>
              <FaEdit /> Editar
            </button>
          )}
        </div>

        <div className="cards-grid">
          {/* Card de info/edición */}
          <InfoCard>
            <div className="card-header">
              <span className="card-label">Información general</span>
            </div>

            {!editando ? (
              <div className="info-display">
                <div className="info-row">
                  <span className="info-key"><FaBuilding /> Nombre</span>
                  <span className="info-val">{dataempresa?.nombre ?? "—"}</span>
                </div>
                <div className="info-row">
                  <span className="info-key"><MdAttachMoney /> Moneda</span>
                  <span className="info-val">{dataempresa?.simbolomoneda ?? "—"}</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(guardar)} className="edit-form">
                <div className="field">
                  <label>Nombre de la empresa</label>
                  <input
                    type="text"
                    {...register("nombre", { required: "Campo requerido" })}
                    placeholder="Ej: Mi Tienda SRL"
                  />
                  {errors.nombre && <span className="error">{errors.nombre.message}</span>}
                </div>
                <div className="field">
                  <label>Símbolo de moneda</label>
                  <input
                    type="text"
                    maxLength={3}
                    {...register("simbolomoneda", { required: "Campo requerido" })}
                    placeholder="Ej: $, €, S/"
                  />
                  {errors.simbolomoneda && <span className="error">{errors.simbolomoneda.message}</span>}
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={cancelarEdicion} disabled={isLoading}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-save" disabled={isLoading}>
                    <FaSave /> {isLoading ? "Guardando..." : "Guardar"}
                  </button>
                </div>
              </form>
            )}
          </InfoCard>

          {/* Card de estadísticas */}
          <StatsCard>
            <div className="card-header">
              <span className="card-label">Estadísticas</span>
            </div>
            <div className="stat">
              <div className="stat-icon users"><FaUsers /></div>
              <div className="stat-info">
                <span className="stat-label">Usuarios registrados</span>
                <span className="stat-value">{contadorusuarios}</span>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon money"><MdAttachMoney /></div>
              <div className="stat-info">
                <span className="stat-label">Moneda configurada</span>
                <span className="stat-value">{dataempresa?.simbolomoneda ?? "—"}</span>
              </div>
            </div>
          </StatsCard>
        </div>
      </section>
    </Container>
  );
}

const Container = styled.div`
  min-height: 100vh;
  background-color: ${({ theme }) => theme.bgtotal};
  color: ${({ theme }) => theme.text};
  width: 100%;
  display: grid;
  padding: 1rem;
  grid-template-rows: 100px 1fr;

  .header {
    display: flex;
    align-items: center;
  }

  .page-content {
    padding: 1.5rem;
    max-width: 900px;
    width: 100%;
  }

  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .page-title {
    display: flex;
    align-items: center;
    gap: 1rem;

    .page-icon {
      font-size: 2rem;
      color: #ef552b;
    }

    h1 {
      font-size: 1.6rem;
      font-weight: 700;
      margin: 0;
    }
    p {
      font-size: 0.85rem;
      opacity: 0.55;
      margin: 0;
    }
  }

  .btn-edit {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #ef552b;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.55rem 1.2rem;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
    &:hover {
      background: #d94820;
      transform: translateY(-1px);
    }
  }

  .cards-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.2rem;
    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }
`;

const InfoCard = styled.div`
  background: ${({ theme }) => theme.bg};
  border-radius: 16px;
  border: 1px solid rgba(239,85,43,0.2);
  padding: 1.5rem;

  .card-header {
    margin-bottom: 1.2rem;
    .card-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.5;
      font-weight: 600;
    }
  }

  .info-display {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(128,128,128,0.12);
    &:last-child { border-bottom: none; }

    .info-key {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.9rem;
      opacity: 0.6;
    }
    .info-val {
      font-size: 1rem;
      font-weight: 600;
    }
  }

  .edit-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    label {
      font-size: 0.82rem;
      opacity: 0.6;
      font-weight: 500;
    }

    input {
      background: ${({ theme }) => theme.bgtotal};
      border: 1px solid rgba(128,128,128,0.25);
      border-radius: 8px;
      padding: 0.6rem 0.9rem;
      color: ${({ theme }) => theme.text};
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s;
      &:focus {
        border-color: #ef552b;
      }
    }

    .error {
      color: #f87171;
      font-size: 0.78rem;
    }
  }

  .form-actions {
    display: flex;
    gap: 0.75rem;
    justify-content: flex-end;
    margin-top: 0.5rem;

    .btn-cancel {
      background: transparent;
      border: 1px solid rgba(128,128,128,0.3);
      border-radius: 8px;
      padding: 0.5rem 1.1rem;
      color: ${({ theme }) => theme.text};
      cursor: pointer;
      font-size: 0.9rem;
      transition: 0.2s;
      &:hover { background: rgba(128,128,128,0.1); }
    }

    .btn-save {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #ef552b;
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 0.5rem 1.2rem;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: 0.2s;
      &:hover:not(:disabled) { background: #d94820; }
      &:disabled { opacity: 0.6; cursor: not-allowed; }
    }
  }
`;

const StatsCard = styled.div`
  background: ${({ theme }) => theme.bg};
  border-radius: 16px;
  border: 1px solid rgba(128,128,128,0.12);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .card-header {
    margin-bottom: 0.2rem;
    .card-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.5;
      font-weight: 600;
    }
  }

  .stat {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(128,128,128,0.1);
    &:last-child { border-bottom: none; }
  }

  .stat-icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    flex-shrink: 0;

    &.users {
      background: rgba(96,165,250,0.15);
      color: #60a5fa;
    }
    &.money {
      background: rgba(167,139,250,0.15);
      color: #a78bfa;
    }
  }

  .stat-info {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .stat-label {
      font-size: 0.78rem;
      opacity: 0.5;
    }
    .stat-value {
      font-size: 1.4rem;
      font-weight: 700;
    }
  }
`;

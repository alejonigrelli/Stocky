import styled from "styled-components";
import { Header, useEmpresaStore, useProductosStore } from "../../index";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaBoxes, FaExclamationTriangle, FaUsers, FaEdit } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export function HomeTemplate() {
  const navigate = useNavigate();
  const [state, setState] = useState(false);
  const { dataempresa, contadorusuarios, contarusuariosXempresa } = useEmpresaStore();
  const { mostrarproductos, reportBajoMinimo } = useProductosStore();

  const { data: dataproductos } = useQuery({
    queryKey: ["Home Productos", { _id_empresa: dataempresa?.id }],
    queryFn: () => mostrarproductos({ _id_empresa: dataempresa?.id }),
    enabled: !!dataempresa?.id,
  });

  const { data: dataBajoMinimo } = useQuery({
    queryKey: ["Home Bajo Minimo", { _id_empresa: dataempresa?.id }],
    queryFn: () => reportBajoMinimo({ _id_empresa: dataempresa?.id }),
    enabled: !!dataempresa?.id,
  });

  useQuery({
    queryKey: ["Home Usuarios", { id_empresa: dataempresa?.id }],
    queryFn: () => contarusuariosXempresa({ id_empresa: dataempresa?.id }),
    enabled: !!dataempresa?.id,
  });

  const totalProductos = dataproductos?.length ?? 0;
  const totalBajoMinimo = dataBajoMinimo?.length ?? 0;

  return (
    <Container>
      <header className="header">
        <Header stateConfig={{ state, setState: () => setState(!state) }} />
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>{dataempresa?.nombre ?? "Tu Empresa"}</h1>
          <p>Panel de control de inventario</p>
          <button className="edit-btn" onClick={() => navigate("/configurar/empresa")}>
            <FaEdit /> Configurar empresa
          </button>
        </div>
        <div className="hero-bg" />
      </section>

      <section className="kpis">
        <KpiCard $color="#4ade80">
          <div className="icon-wrap"><FaBoxes /></div>
          <div className="info">
            <span className="label">Total productos</span>
            <span className="value">{totalProductos}</span>
          </div>
        </KpiCard>

        <KpiCard $color={totalBajoMinimo > 0 ? "#f87171" : "#4ade80"}>
          <div className="icon-wrap"><FaExclamationTriangle /></div>
          <div className="info">
            <span className="label">Bajo stock mínimo</span>
            <span className="value">{totalBajoMinimo}</span>
          </div>
        </KpiCard>

        <KpiCard $color="#60a5fa">
          <div className="icon-wrap"><FaUsers /></div>
          <div className="info">
            <span className="label">Usuarios</span>
            <span className="value">{contadorusuarios}</span>
          </div>
        </KpiCard>

        <KpiCard $color="#a78bfa">
          <div className="icon-wrap"><MdAttachMoney /></div>
          <div className="info">
            <span className="label">Moneda</span>
            <span className="value">{dataempresa?.simbolomoneda ?? "-"}</span>
          </div>
        </KpiCard>
      </section>
    </Container>
  );
}

const Container = styled.div`
  position: relative;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.bgtotal};
  color: ${({ theme }) => theme.text};
  width: 100%;
  display: grid;
  padding: 1rem;
  grid-template-rows: 100px 1fr auto;
  gap: 1.5rem;

  .header {
    display: flex;
    align-items: center;
  }

  .hero {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    padding: 2.5rem;
    background: linear-gradient(135deg, rgba(239,85,43,0.15) 0%, transparent 60%);
    border: 1px solid rgba(239,85,43,0.25);
    display: flex;
    align-items: center;

    .hero-text {
      z-index: 1;
      h1 {
        font-size: 2rem;
        font-weight: 700;
        margin: 0 0 0.25rem 0;
      }
      p {
        font-size: 0.95rem;
        opacity: 0.6;
        margin: 0 0 1.2rem 0;
      }
    }

    .hero-bg {
      position: absolute;
      right: -80px;
      top: -80px;
      width: 350px;
      height: 350px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(239,85,43,0.2) 0%, transparent 70%);
      pointer-events: none;
    }

    .edit-btn {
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
  }

  .kpis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    padding-bottom: 1.5rem;
  }
`;

const KpiCard = styled.div`
  background: ${({ theme }) => theme.bg};
  border-radius: 14px;
  border: 1px solid ${({ $color }) => $color}44;
  padding: 1.2rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px ${({ $color }) => $color}33;
  }

  .icon-wrap {
    font-size: 1.6rem;
    color: ${({ $color }) => $color};
    background: ${({ $color }) => $color}22;
    border-radius: 10px;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .label {
      font-size: 0.78rem;
      opacity: 0.55;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .value {
      font-size: 1.7rem;
      font-weight: 700;
      line-height: 1;
    }
  }
`;
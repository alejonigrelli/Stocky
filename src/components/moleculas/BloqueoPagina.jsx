import styled from "styled-components";
import { FaLock } from "react-icons/fa";

export function BloqueoPagina({ state }) {
  if (state) return null;

  return (
    <Container>
      <div className="bloqueo-card">
        <div className="icon-wrapper">
          <FaLock className="icono" />
        </div>
        <h2 className="titulo">Acceso Restringido</h2>
        <p className="mensaje">No tienes los permisos a esta sección.</p>
      </div>
    </Container>
  );
}

const Container = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.bg === '#0F1117' ? 'rgba(15, 17, 23, 0.8)' : 'rgba(249, 250, 251, 0.8)'};
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 20px;
  animation: fadeIn 0.4s ease-out;

  .bloqueo-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: ${({ theme }) => theme.bg};
    padding: 3rem 2rem;
    border-radius: 24px;
    border: 1px solid ${({ theme }) => theme.bg3};
    box-shadow: 0 20px 40px rgba(0,0,0,0.08);
    max-width: 450px;
    width: 100%;
    transform: translateY(0);
    animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .icon-wrapper {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: rgba(239, 85, 43, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
    position: relative;
    
    &::after {
      content: "";
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      border: 2px dashed rgba(239, 85, 43, 0.2);
      animation: spin 10s linear infinite;
    }
  }

  .icono {
    font-size: 32px;
    color: #ef552b;
  }

  .titulo {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    margin: 0 0 0.75rem 0;
  }

  .mensaje {
    font-size: 0.95rem;
    color: ${({ theme }) => theme.textSecondary ?? "#6B7280"};
    margin: 0;
    line-height: 1.5;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { 
      opacity: 0;
      transform: translateY(20px);
    }
    to { 
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
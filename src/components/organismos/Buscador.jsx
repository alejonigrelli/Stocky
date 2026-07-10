import styled from "styled-components";
import { FaSearch } from "react-icons/fa";

export function Buscador({ setBuscador, onFocus, funcion }) {
  const buscar = (e) => {
    setBuscador(e.target.value);
  };

  function ejecutarfuncion() {
    if (funcion) {
      funcion();
    }
  }

  return (
    <Container onClick={ejecutarfuncion}>
      <article className="content">
        <FaSearch className="icono" />
        <input 
          onFocus={onFocus} 
          onChange={buscar} 
          type="text" 
          placeholder="Buscar..." 
          onClick={(e) => {
            // Prevent toggling the list when clicking inside the input to type
            if (!funcion) e.stopPropagation(); 
          }}
        />
      </article>
    </Container>
  );
}

const Container = styled.div`
  background-color: ${(props) => props.theme.bg};
  border-radius: 12px;
  height: 50px;
  align-items: center;
  display: flex;
  color: ${(props) => props.theme.text};
  border: 1px solid ${(props) => props.theme.bg3};
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  transition: all 0.25s ease;
  cursor: pointer;

  &:focus-within {
    border-color: #ef552b;
    box-shadow: 0 0 0 3px rgba(239,85,43,0.1);
  }

  .content {
    padding: 0 16px;
    gap: 12px;
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
    height: 100%;

    .icono {
      font-size: 16px;
      color: ${(props) => props.theme.textSecondary ?? "#6B7280"};
      transition: color 0.2s;
    }

    input {
      font-size: 0.95rem;
      width: 100%;
      height: 100%;
      outline: none;
      background: none;
      border: 0;
      color: ${(props) => props.theme.text};
      cursor: text;
      
      &::placeholder {
        color: ${(props) => props.theme.textSecondary ?? "#9CA3AF"};
      }
    }
  }

  &:focus-within .content .icono {
    color: #ef552b;
  }
`;
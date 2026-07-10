import styled from "styled-components";
import { Icono } from "../../index";
export function Btnsave({ funcion, titulo, bgcolor, icono, url, isLoading, textcolor }) {
  return (
    <Container type="submit" $bgcolor={bgcolor} $textcolor={textcolor} disabled={isLoading}>
      <Icono>{icono}</Icono>
      <span className="btn" onClick={!isLoading ? funcion : undefined}>
        <a href={url} target="_blank">
          {isLoading ? "..." : titulo}
        </a>
      </span>
    </Container>
  );
}
const Container = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  text-decoration: none;
  border: none;
  background-color: initial;
  z-index: 2;
  opacity: ${(props) => (props.disabled ? 0.6 : 1)};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};

  .btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: ${(props) => props.$bgcolor};
    padding: 0.6em 1.4em;
    font-weight: 600;
    font-size: 15px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transition: all 0.25s ease;
    white-space: nowrap;
    color: ${(props) => props.$textcolor || "#fff"};
    
    a {
      text-decoration: none;
      color: inherit;
    }
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
      filter: brightness(1.1);
    }
    
    &:active {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }
`;
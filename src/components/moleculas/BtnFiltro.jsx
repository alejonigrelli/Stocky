import styled from "styled-components";

export function BtnFiltro({bgcolor, textcolor, icono, funcion}) {
  return (
    <Container $bgcolor={bgcolor} $textcolor={textcolor} onClick={funcion}>
      <div className="contentIcon">
        <span>{icono}</span>
      </div>
    </Container >
  );
}

const Container = styled.button`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;

  /* Fondo inverso según tema */
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.body};

  cursor: pointer;

  box-shadow: 0 4px 12px rgba(0,0,0,0.15);

  transition:
    transform 0.15s ease,
    box-shadow 0.25s ease,
    background-color 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.25);
  }

  &:active {
    transform: scale(0.95);
    box-shadow: 0 4px 8px rgba(0,0,0,0.18);
  }

  svg {
    font-size: 20px;
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: rotate(90deg);
  }
`;
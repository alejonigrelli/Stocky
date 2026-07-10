import styled from "styled-components";

export function AccionTabla({funcion, icono, color, fontSize}) {
  return (
    <Container onClick={funcion} $color={color} $fontSize={fontSize}>
      {icono}
    </Container>
  );
}

const Container = styled.button`
  color: ${(props) => props.$color};
  font-size: ${(props) => props.$fontSize};
  cursor: pointer;
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => props.$color}15; /* 15 hex = ~8% opacity */
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;
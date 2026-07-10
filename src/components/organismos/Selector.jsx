import styled from "styled-components";
import { v } from "../../styles/variables";

export function Selector({color, state, funcion, texto1, texto2}) {
  return (
    <Container $color={color} onClick={funcion}>
      <div>
        <span>{texto1}</span>
        <span>{texto2}</span>
      </div>
      <span className={state? "open" : "close"}>{<v.iconoFlechabajo/>}</span>
    </Container>
  );
}

const Container = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
height: 100%;
cursor: pointer;
border: 2px solid ${(props) => props.$color};
border-radius: 10px;
padding: 10px;
gap: 10px;
transition: background-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
font-weight: 600;
box-shadow: 4px 9px 20px -12px ${(props) => props.$color};
.open{
    transform: rotate(180deg);
}
.close{
    transform: rotate(0deg);
}
&:hover{
    background-color: ${(props) => props.$color};
    color: #000;
    box-shadow: 0px 12px 24px -8px ${(props) => props.$color};
}
span:last-child{
  transition: transform 0.4s ease;
}
`;
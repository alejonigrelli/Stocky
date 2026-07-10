import styled from "styled-components";

export function Mensaje({state}) {
  return (
    <Container className={state?"":"visible"}>
      <span className="icono">⚠️</span>
      <span className="mensaje">No tienes permisos a esta sección</span>
    </Container>
  );
}
const Container = styled.div`
position: absolute;
z-index: 10;
background: rgb(95, 45, 8);
border: 1px solid rgba(220, 129, 38, 0.6);
border-radius: 10px;
padding: 10px;
display: flex; 
gap: 15px;
width: 100%;
height: 100%;
opacity: 0;
align-items: center;
justify-content: center;
flex-direction: column;

.mensaje{
  color: #FFF;
}

&:hover{
  &.visible{
    opacity: 1;
  }
}
.icono{
  font-size: 30px;
}
`;
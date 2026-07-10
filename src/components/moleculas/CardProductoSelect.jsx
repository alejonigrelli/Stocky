import styled from "styled-components";

export function CardProductoSelect({texto1, texto2}) {
  return (
    <Container>
      <span className="descripcion">{texto1}</span>
      <span className="stock">Stock actual: {texto2}</span>
    </Container>
  );
}

const Container = styled.div`
margin-top: 10px;
display: flex;
flex-direction: column;
border-radius: 15px;
border: 1px dashed #ee721f;
background-color: rgba(173, 123, 43, 0.1);
padding: 10px;
margin-bottom: 10px;

.descripcion{
    color: #ee721f;
    font-weight: 800;
}
.stock{
    color: ${({ theme }) => theme.text};
    font-weight: 500;
}

`;
import styled from "styled-components";

export function ErrorMolecula({mensaje}) {
  return (
    <Container>
      <span>Error...{mensaje}</span>
    </Container>
  );
}

const Container = styled.div`
height: 100vh;
width: 100vw;
display: flex;
justify-content: center;
align-items: center;
font-size: 20px;
color: red;
`;
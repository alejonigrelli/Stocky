import styled from "styled-components";

export function CardDatosEmpresa({titulo, valor, img}) {
  return (
    <Container>
      <p className="label">{titulo}</p>
      <div className="value-row">
        <span className="value">{valor}</span>
        {img && <img src={img} alt={titulo}/>}
      </div>
    </Container>
  );
}

const Container = styled.div`
  background: ${({ theme }) => theme.bgtotal};
  border: 1px solid ${({ theme }) => theme.bg3};
  border-radius: 12px;
  padding: 0.75rem 1.1rem;
  min-width: 110px;
  transition: border-color 0.2s, box-shadow 0.2s;
  cursor: default;

  &:hover {
    border-color: rgba(239,85,43,0.4);
    box-shadow: 0 0 0 3px rgba(239,85,43,0.08);
  }

  .label {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    font-weight: 600;
    opacity: 0.45;
    margin-bottom: 4px;
    color: inherit;
  }

  .value-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .value {
    font-size: 1.3rem;
    font-weight: 700;
    line-height: 1;
  }

  img {
    width: 36px;
    object-fit: contain;
  }
`;
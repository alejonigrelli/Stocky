import styled from "styled-components";
import {v} from "../../../index";
export function Paginacion({table, pagina, maximo, irinicio}) {
  return (
    <Container>
      <button onClick={()=> irinicio()} disabled={!table.getCanPreviousPage()}>
         <span>{<v.iconotodos/>}</span>
      </button>
      <button disabled={!table.getCanPreviousPage()} onClick={()=> table.previousPage()}>
        <span className="iconoIzquierda">{<v.iconoflechaderecha/>}</span>
      </button>
      <span>{pagina}</span>
      <p>de {maximo}</p>
      <button disabled={!table.getCanNextPage()} onClick={()=> table.nextPage()}>
         <span>{<v.iconoflechaderecha/>}</span>
      </button>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;

  button {
    background-color: ${({ theme }) => theme.text};
    border: none;
    padding: 5px 10px;
    border-radius: 3px;
    height: 40px;
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    text-align: center;
    transition: 0.3s;

    &:hover {
      box-shadow: 0px 4px 8px -3px ${({ theme }) => theme.text};
    }
    .iconoIzquierda {
      transform: rotate(-180deg);
    }
    span {
      color: ${({theme})=>theme.textInverse};
      display: flex;
      svg {
        font-size: 15px;
        font-weight: 800;
      }
    }
  }

  button[disabled] {
    background-color: #646464;
    cursor: no-drop;
    box-shadow: none;
  }
`;
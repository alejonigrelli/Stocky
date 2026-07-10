import styled from "styled-components";
import { Header, ContentFiltro, Title, v, Buscador, Btnsave, Tabs, RegistrarKardex, useKardexStore} from "../../index";
import { useState } from "react";

export function KardexTemplate({data}) {
  const [state, setState] = useState(false);
  const [dataSelect, setdataSelect] = useState([]);
  const [accion, setAccion] = useState("");
  const [openRegistro, setOpenRegistro] = useState(false);
  const [tipo, setTipo] = useState("");
  const nuevaentrada = () => {
    setOpenRegistro(true);
    setTipo("entrada");
  }
  const nuevasalida = () => {
    setOpenRegistro(true);
    setTipo("salida");
  }
  const {setBuscador} = useKardexStore();
  return (
    <Container>
      {openRegistro && <RegistrarKardex tipo={tipo} dataSelect={dataSelect} accion={accion}onClose={()=>setOpenRegistro(!openRegistro)}/>}
      
      <header className="header">
        <Header 
        stateConfig={{state : state, setState : ()=> setState(!state)}}
        />
      </header>
      <section className="area1">
        <ContentFiltro>
          <Title>Kardex</Title>
          <Btnsave bgcolor="#52de65" titulo="+ Entrada" funcion={nuevaentrada}/>
          <Btnsave bgcolor="#fb6661" titulo="- Salida" funcion={nuevasalida}/>

        </ContentFiltro>
      </section>
      <section className="area2">
          <Buscador setBuscador={setBuscador}/>
      </section>
      <section className="main">
          <Tabs data={data}/>
      </section>
    </Container> 
  );
}

const Container = styled.div`
  min-height: 100vh;
  background-color: ${({theme})=>theme.bgtotal};
  color: ${({theme})=>theme.text};
  width: 100%;
  display: grid;
  padding: 1rem;
  grid-template: 
  "header" 100px
  "area1" 100px
  "area2" 100px
  "main" auto; 
  .header{
    grid-area: header;
    display: flex;
    align-items: center;
  }
  .area1{
    grid-area: area1;
    display: flex;
    align-items: center;
  }
  .area2{
    grid-area: area2;
    display: flex;
    align-items: center;
    justify-content: end;
  }
  .main{
    grid-area: main;
  }
  `;

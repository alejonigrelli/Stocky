import styled from "styled-components";
import { Header, BtnFiltro, ContentFiltro, Title, v, Buscador, useMarcaStore, RegistrarUsuarios, TablaUsuarios, useUsuariosStore} from "../../index";
import { useState } from "react";

export function UsuariosTemplate({data}) {
  const [state, setState] = useState(false);
  const [dataSelect, setdataSelect] = useState([]);
  const [accion, setAccion] = useState("");
  const [openRegistro, setOpenRegistro] = useState(false);
  const nuevoRegistro = () => {
    setOpenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect([]);
  }
  const {setBuscador} = useUsuariosStore();
  return (
    <Container>
      {openRegistro && <RegistrarUsuarios dataSelect={dataSelect} accion={accion}onClose={()=>setOpenRegistro(!openRegistro)}/>}
      
      <header className="header">
        <Header 
        stateConfig={{state : state, setState : ()=> setState(!state)}}
        />
      </header>
      <section className="area1">
        <ContentFiltro>
          <Title>Personal</Title>
          <BtnFiltro funcion={nuevoRegistro} bgcolor="#f6f3f3" textcolor="#353535" icono={<v.agregar/>}/>
        </ContentFiltro>
      </section>
      <section className="area2">
          <Buscador setBuscador={setBuscador}/>
      </section>
      <section className="main">
          <TablaUsuarios data={data} setOpenRegistro={setOpenRegistro} setdataSelect={setdataSelect} setAccion={setAccion} />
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

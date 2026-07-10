import styled from "styled-components";
import { BtnCircular, UserAuth, v,ListaMenuDesplegable,DesplegableUser, useAuthStore } from "../../index";
export function Header({ stateConfig }) {
  const {signOut} = useAuthStore()
  const { user } = UserAuth();
  const funcionXtipo = async (p) => {
    if (p.tipo === "cerrarsesion") {
     
      await signOut();
    }
  };
  return (
    <Container>
      
      <Datauser onClick={stateConfig.setState}>
        <div className="imgContainer">
          <img src="https://i.ibb.co/kGYgRZ8/programador.png" />
        </div>
        <BtnCircular
          icono={<v.iconocorona />}
          width="25px"
          height="25px"
          bgcolor={`linear-gradient(15deg, rgba(255, 88, 58, 0.86) 9%, #f8bf5b 100%);`}
          textcolor="#ffffff"
          fontsize="11px"
          translatex="-50px"
          translatey="-12px"
        />
        <span className="nombre">{user.email}</span>
        {stateConfig.state && (
        <ListaMenuDesplegable
          data={DesplegableUser}
          top="62px"
          funcion={(p) => funcionXtipo(p)}
        />
      )}
      </Datauser>
    </Container>
  );
}
const Container = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;
  justify-content: end;
`;
const Datauser = styled.div`
  z-index: 10;
  position: relative;
  top: 0;
  right: 0;
  width: auto;
  max-width: 220px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 6px 12px 6px 6px;
  border-radius: 50px;
  margin: 15px;
  cursor: pointer;
  gap: 8px;
  border: 1px solid ${({ theme }) => theme.bg3};
  background: ${({ theme }) => theme.bg};
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  .imgContainer {
    height: 36px;
    width: 36px;
    min-height: 36px;
    min-width: 36px;
    border-radius: 50%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(239,85,43,0.1);
    img { width: 100%; object-fit: cover; }
  }
  &:hover {
    border-color: #ef552b;
    box-shadow: 0 0 0 3px rgba(239,85,43,0.1);
  }
  .nombre {
    font-weight: 500;
    font-size: 0.82rem;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    max-width: 130px;
    opacity: 0.7;
  }
`;
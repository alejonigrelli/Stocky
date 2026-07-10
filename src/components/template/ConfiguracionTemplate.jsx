import styled from "styled-components";
import fondocuadros from "../../assets/fondocuadros.svg";
import {  Link } from "react-router-dom";
import { DataModulosConfiguracion } from "../../utils/dataEstatica";
import {Mensaje} from "../../index"
export function ConfiguracionTemplate() {
  
  return (
    <Container>
      <div id="cards">
        {DataModulosConfiguracion.map((item, index) => {
          return (
            <Link to={item.state?item.link:""} className={item.state?"card": "card false"} key={index}>
              <Mensaje state={item.state}/>
              <div className="card-content">
                <div className="card-image">
                  <img src={item.icono} />
                </div>
       

                <div className="card-info-wrapper">
                  <div className="card-info">
                    <i className="fa-duotone fa-unicorn"></i>
                    <div className="card-info-title">
                      <h3>{item.title}</h3>
                      <h4>{item.subtitle}</h4>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
const Container = styled.div`
  background-color: ${(props) => props.theme.bgtotal};
  background-image:
    linear-gradient(
      0deg,
      ${(props) => props.theme.rgbafondoanimado} 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      ${(props) => props.theme.rgbafondoanimado} 1px,
      transparent 1px
    );
  background-size: 30px 30px;

  display: flex;
  justify-content: center;
  align-items: flex-start;

  min-height: 100vh;
  height: auto;
  width: 100%;
  min-width: 0; 
  flex: 1;     
  box-sizing: border-box;

  overflow-x: hidden;
  overflow-y: auto;

  padding: 40px 20px;
  transition: background-color 0.3s ease;

  &::-webkit-scrollbar {
    width: 8px;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${(props) => props.theme.colorScroll};
    border-radius: 10px;

    &:hover {
      background-color: ${(props) => props.theme.primary};
    }
  }

  #cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 24px;
    max-width: 1400px;
    width: 100%;
    min-width: 0;
    padding: 0 20px;
  }

  .card {
    background-color: ${(props) => props.theme.bgcards};
    border-radius: 16px;
    cursor: pointer;
    display: flex;
    min-height: 320px;
    height: auto;
    width: 100%;
    position: relative;
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    border: 2px solid rgb(220, 129, 38);
    overflow: hidden;

    &:hover {
    border: 2px solid rgb(240, 150, 55);
    box-shadow:
      0 0 28px rgba(220, 129, 38, 0.6),
      inset 0 0 18px rgba(220, 129, 38, 0.2);
    transform: translateY(-8px);

    .card-image img {
      filter: grayscale(0) brightness(1.15);
      transform: scale(1.08);
    }

    &::after {
      opacity: 1;
    }
  }

  &.false {
    opacity: 0.55;

    &:hover {
      opacity: 1; /* volvemos a tu valor original */
      border: 2px solid rgb(210, 120, 35);
      box-shadow:
        0 0 22px rgba(210, 120, 35, 0.45),
        inset 0 0 15px rgba(210, 120, 35, 0.18);

      .card-image img {
        filter: grayscale(0);
      }
    }
  }
}

  .card::before,
  .card::after {
    border-radius: inherit;
    content: '';
    height: 100%;
    left: 0;
    opacity: 0;
    position: absolute;
    top: 0;
    transition: opacity 500ms ease;
    width: 100%;
    pointer-events: none;
  }

  .card::before {
    z-index: 3;
  }

  .card::after {
    background: radial-gradient(
      900px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
      ${(props) => props.theme.cardGlowHover},
      transparent 40%
    );
    z-index: 1;
  }

  .card:hover::before {
    opacity: 1;
  }

  .card > .card-content {
    background-color: ${(props) => props.theme.bgcards};
    border-radius: inherit;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    inset: 2px;
    padding: 28px 24px;
    position: absolute;
    z-index: 2;
    justify-content: space-between;
  }

  h1,
  h2,
  h3,
  h4,
  span {
    font-family: 'Rubik', 'Segoe UI', sans-serif;
    font-weight: 600;
    margin: 0;
  }

  .card-image {
    align-items: center;
    display: flex;
    height: 140px;
    justify-content: center;
    margin-bottom: 12px;

    img {
      transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      height: 75%;
      width: auto;
      filter: grayscale(100%);
    }
  }

  .card-info-wrapper {
    align-items: flex-end;
    display: flex;
    flex-grow: 1;
    justify-content: flex-start;
  }

  .card-info {
    align-items: flex-start;
    display: flex;
    gap: 12px;
    width: 100%;
  }

  .card-info-title > h3 {
    font-size: 1.25em;
    line-height: 28px;
    color: ${(props) => props.theme.colorsubtitlecard};
    font-weight: 600;
    margin-bottom: 6px;
  }

  .card-info-title > h4 {
    color: ${(props) => props.theme.colortitlecard};
    font-size: 0.95em;
    font-weight: 500;
    line-height: 18px;
    transition: color 0.3s ease;
  }

   @media (max-width: 1024px) {
    padding: 32px 16px;

    #cards {
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      max-width: 800px;
    }

    .card {
      min-height: 300px;
    }
  }

  @media (max-width: 768px) {

  padding: 20px 14px;

  #cards {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 18px;
    width: 100%;
  }

  .card {
    width: 100%;
    min-height: 260px;
    height: auto;
    display: flex;
    flex-direction: column;
  }

  .card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 18px;
  }

  .card-image {
    height: 95px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-image img {
    max-height: 75px;
    width: auto;
    object-fit: contain;
  }

  .card-info-title h3 {
    font-size: 1rem;
    line-height: 22px;
  }

  .card-info-title h4 {
    font-size: 0.9rem;
    line-height: 18px;
  }

  .card-info-description {
    font-size: 0.85rem;
    line-height: 18px;
    word-break: break-word;
  }

}
  @media (max-width: 600px) {

  #cards {
    grid-template-columns: 1fr;
    gap: 16px;
    width: 100%;
  }

  .card {
    width: 100%;
    min-height: 260px;   
    height: auto;
    display: flex;
    flex-direction: column;
  }

  .card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between; 
    padding: 18px;
  }

  .card-image {
    height: 90px; 
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-image img {
    max-height: 70px;
    width: auto;
    object-fit: contain;
  }

  .card-info-title h3 {
    font-size: 1rem;
    line-height: 22px;
  }

  .card-info-title h4 {
    font-size: 0.9rem;
    line-height: 18px;
  }

  .card-info-description {
    font-size: 0.85rem;
    line-height: 18px;
    word-break: break-word;
  }

}

`;

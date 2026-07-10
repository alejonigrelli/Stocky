import styled from "styled-components";
import {
  LinksArray,
  SecondarylinksArray,
  SidebarCard,
  ToggleTema,
} from "../../../index";
import {v} from "../../../styles/variables"
import { NavLink } from "react-router-dom";

export function Sidebar({ state, setState }) {

  return (
    <Main $isopen={state.toString()}>
      <span className="Sidebarbutton" onClick={() => setState(!state)}>
        {<v.iconoflechaderecha />}
      </span>
      <Container $isopen={state.toString()} className={state ? "active" : ""}>
        <div className="Logocontent">
          <div className="imgcontent">
            <img src={v.logo} />
          </div>
          <h2>Stockly</h2>
        </div>
        {LinksArray.map(({ icon, label, to }) => (
          <div
            className={state ? "LinkContainer active" : "LinkContainer"}
            key={label}
          >
            <NavLink
              to={to}
              className={({ isActive }) => `Links${isActive ? ` active` : ``}`}
            >
              <div className="Linkicon">{icon}</div>
              <span className={state ? "label_ver" : "label_oculto"}>
                {label}
              </span>
              
            </NavLink>
          </div>
        ))}
        <Divider />
        {SecondarylinksArray.map(({ icon, label, to }) => (
          <div
            className={state ? "LinkContainer active" : "LinkContainer"}
            key={label}
          >
            <NavLink
              to={to}
              className={({ isActive }) => `Links${isActive ? ` active` : ``}`}
            >
              <div className="Linkicon">{icon}</div>
              <span className={state ? "label_ver" : "label_oculto"}>
                {label}
              </span>
             
            </NavLink>
          </div>
        ))}
        <ToggleTema/>
        <Divider />
        {state && <SidebarCard />}
      </Container>
    </Main>
  );
}
const Container = styled.div`
  color: ${(props) => props.theme.text};
  background: ${(props) => props.theme.bg};
  border-right: 1px solid ${(props) => props.theme.bg3};
  position: fixed;
  padding-top: 20px;
  z-index: 1;
  height: 100%;
  width: 65px;
  transition: width 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  overflow-y: auto;
  overflow-x: hidden;
  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb {
    background-color: ${(props) => props.theme.colorScroll};
    border-radius: 10px;
  }
  &.active { width: 220px; }

  .Logocontent {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-bottom: 32px;
    padding-top: 8px;
    .imgcontent {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 30px;
      cursor: pointer;
      transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
      transform: ${({ $isopen }) => ($isopen === "true" ? `scale(0.75)` : `scale(1.5)`)};
      img {
        width: 100%;
        animation: flotar 2s ease-in-out infinite alternate;
      }
    }
    h2 {
      display: ${({ $isopen }) => ($isopen === "true" ? `block` : `none`)};
      font-size: 1rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      background: linear-gradient(135deg, #ef552b, #f8a55b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    @keyframes flotar {
      0%   { transform: translate(0, 0px); }
      50%  { transform: translate(0, 5px); }
      100% { transform: translate(0, 0px); }
    }
  }

  .LinkContainer {
    margin: 2px 8px;
    border-radius: 10px;
    transition: background 0.15s ease;
    &:hover { background: ${(props) => props.theme.bgAlpha}; }

    .Links {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: ${(props) => props.theme.textSecondary ?? props.theme.text};
      height: 48px;
      border-radius: 10px;
      padding: 0 4px;
      transition: color 0.15s ease;

      .Linkicon {
        padding: 6px 12px;
        display: flex;
        svg { font-size: 20px; }
      }

      .label_ver {
        font-size: 0.88rem;
        font-weight: 500;
        transition: opacity 0.2s ease;
        opacity: 1;
        white-space: nowrap;
      }
      .label_oculto { opacity: 0; }

      &.active {
        color: #ef552b;
        font-weight: 600;
        background: rgba(239, 85, 43, 0.1);
        position: relative;
        &::before {
          content: "";
          position: absolute;
          left: 0;
          top: 20%;
          height: 60%;
          width: 3px;
          background: #ef552b;
          border-radius: 0 3px 3px 0;
          box-shadow: 0 0 8px rgba(239,85,43,0.4);
        }
      }
    }
    &.active { padding: 0; }
  }
`;

const Main = styled.div`
  .Sidebarbutton {
    position: fixed;
    top: 70px;
    left: 42px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: ${(props) => props.theme.bg};
    border: 1px solid ${(props) => props.theme.bg3};
    box-shadow: var(--shadow-sm, 0 1px 4px rgba(0,0,0,0.12));
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    z-index: 2;
    color: ${(props) => props.theme.text};
    transform: ${({ $isopen }) =>
      $isopen === "true" ? `translateX(162px) rotate(3.142rad)` : `initial`};
    &:hover {
      border-color: #ef552b;
      color: #ef552b;
      box-shadow: 0 0 8px rgba(239,85,43,0.25);
    }
  }
`;

const Divider = styled.div`
  height: 1px;
  width: calc(100% - 16px);
  margin: 8px auto;
  background: ${(props) => props.theme.bg3};
`;
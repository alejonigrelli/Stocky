import { NavLink, Outlet, useLocation } from "react-router-dom";
import styled from "styled-components";
import { FaBoxes, FaExclamationTriangle, FaListAlt, FaExchangeAlt } from "react-icons/fa";

export function ReportesTemplate() {
  const location = useLocation();

  return (
    <Container>
      <PageHeader>
        <h1>Reportes y Estadísticas</h1>
        <p>Analiza el estado de tu inventario y movimientos</p>
      </PageHeader>

      <TabsContainer>
        <div className="tabs-scroll">
          <TabItem to="stock-actual-todos" className={({isActive}) => isActive || location.pathname === "/reportes" ? "active" : ""}>
            <FaBoxes className="icon" />
            <span>Stock general</span>
          </TabItem>
          <TabItem to="stock-actual-por-producto">
            <FaListAlt className="icon" />
            <span>Stock por producto</span>
          </TabItem>
          <TabItem to="stock-bajo-minimo">
            <FaExclamationTriangle className="icon" />
            <span>Bajo mínimo</span>
          </TabItem>
          <TabItem to="kardex-entradas-salidas">
            <FaExchangeAlt className="icon" />
            <span>Entradas/Salidas</span>
          </TabItem>
        </div>
      </TabsContainer>

      <ContentWrapper>
        <Outlet />
      </ContentWrapper>
    </Container>
  );
}

const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  width: 100%;
  color: ${({ theme }) => theme.text};
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  h1 {
    font-size: 1.8rem;
    font-weight: 700;
    margin: 0;
  }
  
  p {
    color: ${({ theme }) => theme.textSecondary ?? "#6B7280"};
    margin: 0;
    font-size: 0.95rem;
  }
`;

const TabsContainer = styled.div`
  border-bottom: 1px solid ${({ theme }) => theme.bg3};
  margin-bottom: 1rem;

  .tabs-scroll {
    display: flex;
    gap: 1.5rem;
    overflow-x: auto;
    scrollbar-width: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const TabItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0.8rem 0.5rem;
  color: ${({ theme }) => theme.textSecondary ?? "#6B7280"};
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  position: relative;
  white-space: nowrap;
  transition: color 0.2s;

  .icon {
    font-size: 1.1rem;
    opacity: 0.7;
    transition: opacity 0.2s;
  }

  &:hover {
    color: ${({ theme }) => theme.text};
    .icon { opacity: 1; }
  }

  &.active {
    color: #ef552b;
    font-weight: 600;
    
    .icon {
      color: #ef552b;
      opacity: 1;
    }

    &::after {
      content: "";
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 3px;
      background-color: #ef552b;
      border-radius: 3px 3px 0 0;
    }
  }
`;

const ContentWrapper = styled.div`
  background: ${({ theme }) => theme.bg};
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.bg3};
  padding: 1.5rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.04);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 500px;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
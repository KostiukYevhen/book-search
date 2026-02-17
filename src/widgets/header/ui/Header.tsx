import styled from "styled-components";

interface HeaderProps {
  children: React.ReactNode;
}

export const Header = ({ children }: HeaderProps) => {
  return (
    <HeaderContainer>
      <HeaderContent>{children}</HeaderContent>
    </HeaderContainer>
  )
}

const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  padding: ${({ theme }) => theme.spacing.sm} 0;
  background-color: ${({ theme }) => theme.colors.header};
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin: 0 auto;
  padding-inline: 12px;
  max-width: 1440px;
`;
import styled from "styled-components";
import { Skeleton } from "../../../shared/ui/Skeleton";

export const BookCardSkeleton = () => {
  return (
    <Container aria-hidden="true">
      <CoverSkeleton />
      <TextContainer>
        <Skeleton width="80%" height="14px" />
        <DetailsContainer>
          <Skeleton width="60%" height="14px" />
          <Skeleton width="40%" height="14px" />
        </DetailsContainer>
      </TextContainer>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const CoverSkeleton = styled.div`
  flex-shrink: 0;
  width: ${({ theme }) => theme.sizes.cover.width};
  height: ${({ theme }) => theme.sizes.cover.height};
  background-color: ${({ theme }) => theme.colors.dropdown.skeleton};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  flex: 1;
`;

const DetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;
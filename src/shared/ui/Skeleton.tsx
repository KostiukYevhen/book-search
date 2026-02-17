import styled, { keyframes } from "styled-components";


const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: 200px 0;
  }
`;

interface SkeletonProps {
  width?: string;
  height?: string;
}

export const Skeleton = styled.div<SkeletonProps>`
  width: ${({ width }) => width || "100%"};
  height: ${({ height }) => height || "14px"};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.dropdown.skeleton} 25%,
    ${({ theme }) => theme.colors.dropdown.skeletonHighlight} 50%,
    ${({ theme }) => theme.colors.dropdown.skeleton} 75%
  );
  background-size: 400px 100%;
  animation: ${shimmer} 1.5s ease-in-out infinite;
`;
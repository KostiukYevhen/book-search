import styled from "styled-components";
import type { BookDoc } from "../model/types";
import { BookCard } from "./BookCard";
import { BookCardSkeleton } from "./BookCardSkeleton";

interface SearchResultsProps {
  books: BookDoc[];
  isLoading: boolean;
  isError: boolean;
  searchTerm: string;
}

const SKELETON_COUNT = 4;

export const SearchResults = ({ books, isLoading, isError, searchTerm }: SearchResultsProps) => {
  if (!searchTerm.trim()) {
    return null;
  }

  return (
    <ResultsContainer>
      <DropdownArrow />
      <ResultsContent>
        {isLoading && <LoadingState />}

        {isError && (
          <MessageContainer>
            Something went wrong. Please try again.
          </MessageContainer>
        )}

        {!isLoading && !isError && books.length === 0 && (
          <MessageContainer>
            No books found for "{searchTerm}"
          </MessageContainer>
        )}

        {!isLoading && !isError && books.length > 0 && (
          <ResultsList id="search-results" role="listbox">
            {books.map((book) => (
              <BookCard key={book.key} book={book} />
            ))}
          </ResultsList>
        )}
      </ResultsContent>
    </ResultsContainer>
  );
}

const LoadingState = () => (
  <ResultsList aria-live="polite">
    {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
      <BookCardSkeleton key={index} />
    ))}
  </ResultsList>
);

const ResultsContainer = styled.div.attrs({ tabIndex: -1 })`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: ${({ theme }) => theme.spacing.lg};
  z-index: 100;
`;

const DropdownArrow = styled.div`
  position: absolute;
  top: -6px;
  right: calc(${({ theme }) => theme.sizes.input.width} / 2 - 6px);
  width: 12px;
  height: 12px;
  background-color: ${({ theme }) => theme.colors.dropdown.background};
  transform: rotate(45deg);
`;

const ResultsContent = styled.div`
  @media (max-width: 480px) {
    width: calc(100vw - 24px);
    max-height: 60vh;
  }
      
  width: ${({ theme }) => theme.sizes.dropdown.width};
  max-height: ${({ theme }) => theme.sizes.dropdown.maxHeight};
  background-color: ${({ theme }) => theme.colors.dropdown.background};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  box-shadow: ${({ theme }) => theme.shadows.dropdown};
  overflow-y: auto;
`;

const ResultsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.lg};
`;

const MessageContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

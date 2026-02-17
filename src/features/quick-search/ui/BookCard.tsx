import styled from "styled-components";
import { buildAmazonUrl } from "../../../shared/lib/buildAmazonUrl";
import type { BookDoc } from "../model/types";

interface BookCardProps {
  book: BookDoc;
}

export const BookCard = ({ book }: BookCardProps) => {
  const { title, author_name, cover_i, first_publish_year } = book;

  const coverUrl = cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-S.jpg` : null;

  const handleClick = () => {
    const amazonUrl = buildAmazonUrl(title);
    window.open(amazonUrl, "_blank", 'noopener,noreferrer');
  }

  return (
    <CardContainer onClick={handleClick} role="option">
      <CoverWrapper>
        {coverUrl ? (
          <CoverImage src={coverUrl} alt={`${title} cover`} />
        ) : (
          <CoverPlaceholder>No Cover</CoverPlaceholder>
        )}
      </CoverWrapper>
      <BookInfo>
        <BookTitle>{title}</BookTitle>
        <BookDetails>
          {author_name && author_name.length > 0 &&
            <BookAuthor>{author_name.join(", ")}</BookAuthor>
          }
          {first_publish_year &&
            <PublishYear>First published: {first_publish_year}</PublishYear>
          }
        </BookDetails>
      </BookInfo>
    </CardContainer>
  );
};

const CardContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.6);
    box-shadow: ${({ theme }) => theme.shadows.card};
  }
`;

const CoverWrapper = styled.div`
  flex-shrink: 0;
  width: ${({ theme }) => theme.sizes.cover.width};
  height: ${({ theme }) => theme.sizes.cover.height};
`;

const CoverImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
`;

const CoverPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 10px;
  color: ${({ theme }) => theme.colors.text.secondary};
  background-color: ${({ theme }) => theme.colors.dropdown.skeleton};
`;

const BookInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  flex: 1;
`;

const BookTitle = styled.div`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const BookDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const BookAuthor = styled.div`
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const PublishYear = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
`;
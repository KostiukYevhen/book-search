import { useCallback } from "react";
import styled from "styled-components";


interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  isOpen: boolean;
  placeholder?: string;
}

export const SearchInput = ({ value, onChange, onFocus, isOpen, placeholder = 'Quick search...' }: SearchInputProps) => {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value), [onChange]);

  return (
    <Input
      type="text"
      id="quick-search"
      name="quick-search"
      role="combobox"
      aria-expanded={isOpen}
      aria-controls="search-results"
      aria-autocomplete="list"
      aria-label="Search books"
      autoComplete="off"
      value={value}
      onChange={handleChange}
      onFocus={onFocus}
      placeholder={placeholder}
    />
  );
};

const Input = styled.input`
  width: ${({ theme }) => theme.sizes.input.width};
  padding: 12px 16px;
  font-size: ${({ theme }) => theme.fontSize.base};
  line-height: ${({ theme }) => theme.lineHeight.base};
  font-weight: 400;
  background-color: ${({ theme }) => theme.colors.input.background};
  color: ${({ theme }) => theme.colors.input.text};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.input.placeholder};
  }

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.text.secondary};
    outline-offset: 1px;
  }
`;
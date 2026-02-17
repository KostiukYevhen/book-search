import { useEffect, useRef, useState } from "react";
import { useDebouncedValue } from "../lib/useDebouncedValue";
import { useLazySearchBooksQuery } from "../api/openLibraryApi";
import styled from "styled-components";
import { SearchInput } from "./SearchInput";
import { SearchResults } from "./SearchResults";

const DEBOUNCE_DELAY = 300;

export const QuickSearch = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const debouncedSearch = useDebouncedValue(searchValue, DEBOUNCE_DELAY);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<ReturnType<typeof trigger> | null>(null);

  const [trigger, { data, isFetching, isError }] = useLazySearchBooksQuery();

  useEffect(() => {
    if (!debouncedSearch.trim() || !isOpen) {
      requestRef.current?.abort();
      return;
    }

    requestRef.current?.abort();
    requestRef.current = trigger(debouncedSearch, true);
  }, [debouncedSearch, isOpen, trigger]);

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleFocus = () => {
    if (searchValue.trim()) {
      setIsOpen(true);
    }
  }

  const handleBlur = (e: React.FocusEvent) => {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      setIsOpen(false);
    }
  }

  const handleChange = (value: string) => {
    setSearchValue(value);

    if (value.trim()) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }

  return (
    <SearchContainer ref={containerRef} onBlur={handleBlur}>
      <SearchInput
        value={searchValue}
        onChange={handleChange}
        onFocus={handleFocus}
        isOpen={isOpen}
        placeholder="Quick search..."
      />
      {isOpen && searchValue.trim() && (
        <SearchResults
          books={data?.docs ?? []}
          isLoading={isFetching}
          isError={isError}
          searchTerm={debouncedSearch}
        />
      )}
    </SearchContainer>
  )
}

const SearchContainer = styled.div`
  position: relative;
`;
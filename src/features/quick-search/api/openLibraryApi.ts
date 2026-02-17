import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { SearchResponse } from "../model/types";

export const openLibraryApi = createApi({
  reducerPath: "openLibraryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://openlibrary.org",
  }),
  endpoints: (build) => ({
    searchBooks: build.query<SearchResponse, string>({
      query: (searchTerm) => ({
        url: "/search.json",
        params: {
          q: searchTerm,
          limit: 10,
          fields: "key,title,author_name,cover_i,first_publish_year",
        },
      }),
    }),
  }),
});

export const { useLazySearchBooksQuery } = openLibraryApi;

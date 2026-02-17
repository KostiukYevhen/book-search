export interface BookAuthor {
  name: string;
}

export interface BookDoc {
  cover_i?: number;
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
}

export interface SearchResponse {
  start: number;
  numFound: number;
  docs: BookDoc[];
}

export type ApiResponse<T> = {
  statusCode: number;
  data: T;
};

export type User = {
  id: number;
  username: string;
  firstName?: string | null;
  lastName?: string | null;
  profileImage?: string | null;
  roles: string[];
};

export type WordSummary = {
  id: number;
  value: string;
  normalizedValue: string;
  partOfSpeech?: { id: number; title: string } | null;
  meanings?: { value: string; shortValue?: string | null }[];
};

export type WordPage = {
  items: WordSummary[];
  meta: { total: number; page: number; limit: number; totalPages: number };
};

export type WordDetail = Omit<WordSummary, 'meanings'> & {
  dictionary?: {
    title: string;
    description?: string | null;
    sourceLanguage: { title: string; shortCode: string };
    targetLanguage: { title: string; shortCode: string };
  } | null;
  partOfSpeech?: {
    title: string;
    shortTitle?: string | null;
    description?: string | null;
    language?: { title: string; shortCode: string } | null;
  } | null;
  pronunciations?: {
    id: number;
    value: string;
    audio?: string | null;
    category?: { title: string } | null;
  }[];
  meanings?: {
    id: number;
    value: string;
    shortValue?: string | null;
    notes?: string | null;
    cefrLevel?: string | null;
    examples?: { id: number; value: string; usage: string }[];
    properties?: {
      property: {
        id: number;
        value: string;
        description?: string | null;
        category?: { title: string } | null;
      };
    }[];
  }[];
};

export type WordListCategory = {
  id: number;
  title: string;
  description?: string | null;
  _count?: { lists: number };
};

export type WordList = {
  id: number;
  title: string;
  description?: string | null;
  categoryId?: number | null;
  category?: WordListCategory | null;
  _count?: { items: number };
};

export type WordListDetail = WordList & {
  items: { wordListId: number; wordId: number; word: WordDetail }[];
};

export type LanguageCode = string;

export type Translation = {
  [language: LanguageCode]: string;
};

export type Word = {
  id: string;
  translations: Translation;

  difficulty: number;
  correct: number;
  wrong: number;

  lastSeen?: string;
};

export type WordList = {
  id: string;
  title: string;
  languages: LanguageCode[];
  words: Word[];
};
export interface CourseEntry {
  image: string;
  place: string;
  number: number;
  id: string;
  title: string;
  intro: string;
}
export interface Letter {
  letter: string;
  name: string;
  word: string;
  translation: string;
  note: string;
}
export interface Table {
  headers: string[];
  rows: string[][];
  readingColumns: number[];
}
export interface Block {
  title: string;
  notes: string[];
  tables: Table[];
}
export interface Question {
  prompt: string;
  options: string[];
  answer: number;
  why: string;
}
export interface Exercise {
  prompt: string;
  solution: string;
  reading?: string;
  ipa?: string;
}
export interface ReviewList {
  title: string;
  items: { term: string; meaning: string }[];
}
export interface Mission {
  title: string;
  prompt: string;
  criteria: string[];
}
export interface Section {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: string;
  blocks: Block[];
  letters?: Letter[];
  words?: string[];
  translations?: Exercise[];
  gaps?: Exercise[];
  wordBank?: string;
  mission?: Mission;
  lists?: ReviewList[];
  questions?: Question[];
}
export interface Lesson extends CourseEntry {
  sections: Section[];
  duration: string;
  level: string;
}
export interface Unit {
  place: string;
  image: string;
  mission: Mission;
  number: number;
  title: string;
  intro: string;
  blocks: { title: string; notes: string[]; examples: string[][] }[];
  questions: Question[];
}

import { Component, computed, input } from '@angular/core';
import lexicon from '../data/pronunciation.json';

interface Pronunciation {
  uk: string;
  ipa: string;
}
const entries: Readonly<Record<string, Pronunciation>> = lexicon;

/** Phrase guides use the citation pronunciation of each word. */
export function readingFor(text: string): Pronunciation | null {
  const tokens =
    text
      .split(' — ')[0]
      .toLowerCase()
      .match(/[a-záéíóúüñ]+|\//gu) ?? [];
  if (!tokens.length || tokens.some((token) => token !== '/' && !entries[token])) return null;
  return {
    uk: tokens.map((token) => entries[token]?.uk ?? ' / ').join(' '),
    ipa: tokens.map((token) => entries[token]?.ipa ?? ' | ').join(' '),
  };
}

@Component({
  selector: 'app-reading',
  template: `@if (guide(); as value) {
    <span class="reading-uk" aria-label="Приблизне читання українською">{{ value.uk }}</span><span
      class="reading-ipa"
      aria-label="Міжнародний фонетичний алфавіт"
      >/{{ value.ipa }}/</span
    >
  }`,
})
export class Reading {
  readonly text = input.required<string>();
  readonly guide = computed(() => readingFor(this.text()));
}

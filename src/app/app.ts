import { Component, computed, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import course from '../data/course.json';
import { Quiz } from './quiz';

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage, Quiz],
  templateUrl: './app.html',
})
export class App {
  readonly lessons = course;
  readonly lesson = signal(course[0]);
  readonly part = signal(0);
  readonly section = computed(() => this.lesson().sections[this.part()]);
  readonly letterIndex = signal(0);
  readonly letter = computed(() => this.section().letters?.[this.letterIndex()]);
  readonly finished = signal<string[]>(this.readProgress());
  readonly done = computed(() => this.lesson().sections.filter((_, i) => this.isDone(i)).length);
  readonly catalog = signal(false);
  readonly audioMessage = signal('');
  readonly icons = ['letters', 'chat', 'hand', 'checklist'];

  private readProgress(): string[] {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('hola-completed') ?? '[]');
      return Array.isArray(saved) ? saved.filter((v): v is string => typeof v === 'string') : [];
    } catch {
      return [];
    }
  }

  isDone(index: number) {
    return this.finished().includes(this.lesson().id + '/' + index);
  }

  complete() {
    if (this.isDone(this.part())) return;
    this.finished.update((items) => [...items, this.lesson().id + '/' + this.part()]);
    try {
      localStorage.setItem('hola-completed', JSON.stringify(this.finished()));
    } catch {}
  }

  openPart(index: number, scroll = true) {
    this.part.set(index);
    this.letterIndex.set(0);
    this.audioMessage.set('');
    window.speechSynthesis?.cancel();
    if (scroll) document.getElementById('study')?.focus();
  }

  enterLesson(item: (typeof course)[number]) {
    this.lesson.set(item);
    this.catalog.set(false);
    this.openPart(0, false);
    window.scrollTo(0, 0);
  }

  chooseLetter(index: number) {
    this.letterIndex.set(index);
    const item = this.letter();
    if (item) this.speak(item.name);
  }

  speak(text: string) {
    this.audioMessage.set('');
    if (!window.speechSynthesis) {
      this.audioMessage.set('Цей браузер не підтримує озвучення.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.82;
    utterance.onerror = (event) => {
      if (!['interrupted', 'canceled'].includes(event.error))
        this.audioMessage.set(
          'Не вдалося відтворити звук. Перевір наявність іспанського голосу у браузері.',
        );
    };
    window.speechSynthesis.speak(utterance);
  }
}

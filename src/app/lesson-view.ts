import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import catalog from '../data/catalog.json';
import { Lesson } from './course-model';
import { Alphabet } from './alphabet';
import { Checklist } from './checklist';
import { WritingTask } from './writing-task';
import { Practice } from './practice';
import { TranslationExercise } from './translation-exercise';
import { Quiz } from './quiz';
import { Reference } from './reference';
import { readMarkers, writeMarkers } from './progress';

@Component({
  selector: 'app-lesson-view',
  imports: [
    NgOptimizedImage,
    RouterLink,
    Alphabet,
    Checklist,
    Practice,
    Quiz,
    Reference,
    TranslationExercise,
    WritingTask,
  ],
  templateUrl: './lesson-view.html',
})
export class LessonView {
  readonly lesson = input.required<Lesson>();
  readonly part = linkedSignal({ source: this.lesson, computation: () => 0 });
  readonly section = computed(() => this.lesson().sections[this.part()]);
  readonly finished = signal(readMarkers('hola-completed'));
  readonly next = computed(() =>
    catalog.find((entry) => entry.number === this.lesson().number + 1),
  );
  readonly done = computed(() => this.lesson().sections.filter((_, i) => this.isDone(i)).length);
  isDone(i: number) {
    return this.finished().includes(this.lesson().id + '/' + this.lesson().sections[i].id);
  }
  complete() {
    if (this.isDone(this.part())) return;
    this.finished.update((items) => [...items, this.lesson().id + '/' + this.section().id]);
    writeMarkers('hola-completed', this.finished());
  }
  openPart(index: number, scroll = true) {
    this.part.set(index);
    if (scroll) document.getElementById('study')?.focus();
  }
}

import { Component, computed, input, output, signal } from '@angular/core';

interface Question {
  prompt: string;
  options: string[];
  answer: number;
  why: string;
}

@Component({
  selector: 'app-quiz',
  template: ` @if (!ended()) {
      <span class="overline">Запитання {{ index() + 1 }} / {{ questions().length }}</span>
      <h3>{{ current().prompt }}</h3>
      <div class="answers">
        @for (option of current().options; track option; let i = $index) {
          <button
            [disabled]="picked() !== null"
            (click)="choose(i)"
            [class.correct]="picked() !== null && current().answer === i"
            [class.wrong]="picked() === i && current().answer !== i"
          >
            {{ option }}
          </button>
        }
      </div>
      @if (picked() !== null) {
        <p role="status">
          <strong>{{
            picked() === current().answer
              ? 'Правильно!'
              : 'Правильна відповідь — ' + current().options[current().answer] + '.'
          }}</strong>
          {{ current().why }}
        </p>
        <button class="primary" (click)="next()">
          {{ index() + 1 === questions().length ? 'Показати результат' : 'Наступне запитання' }}
        </button>
      }
    } @else {
      <h3 role="status">Твій результат — {{ score() }} з {{ questions().length }}</h3>
      <button class="primary" (click)="restart()">Пройти ще раз</button>
    }`,
})
export class Quiz {
  readonly questions = input.required<Question[]>();
  readonly completed = output<void>();
  readonly index = signal(0);
  readonly score = signal(0);
  readonly picked = signal<number | null>(null);
  readonly ended = signal(false);
  readonly current = computed(() => this.questions()[this.index()]);
  choose(i: number) {
    if (this.picked() !== null) return;
    this.picked.set(i);
    if (i === this.current().answer) this.score.update((v) => v + 1);
  }
  next() {
    if (this.index() + 1 === this.questions().length) {
      this.ended.set(true);
      this.completed.emit();
    } else {
      this.index.update((v) => v + 1);
      this.picked.set(null);
    }
  }
  restart() {
    this.index.set(0);
    this.picked.set(null);
    this.score.set(0);
    this.ended.set(false);
  }
}

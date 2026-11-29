import { Component, computed, input, signal } from '@angular/core';
import { Reading } from './reading';
import { Exercise } from './course-model';
@Component({
  selector: 'app-gap-exercise',
  imports: [Reading],
  template: `
    <h3>Заповни пропуски</h3>
    <p>Використай кожне слово один раз.</p>
    <p class="bank" lang="es">{{ wordBank() }}</p>
    @for (item of gaps(); track item.prompt; let i = $index) {
      <div class="gap">
        <label [for]="'gap-' + i">{{ i + 1 }}. {{ item.prompt }}</label
        ><input
          [id]="'gap-' + i"
          lang="es"
          autocomplete="off"
          [value]="answers()[i] || ''"
          (input)="edit(i, $event)"
        />
        @if (checked()) {
          <strong>{{
            correct(i) ? '✓ Правильно' : 'Відповідь — ' + item.solution
          }}</strong><app-reading [text]="item.solution" />
        }
      </div>
    }
    <button class="secondary" (click)="checked.set(true)">Перевірити відповіді</button>
    @if (checked()) {
      <p role="status">Правильних відповідей {{ score() }} з {{ gaps().length }}.</p>
    }
  `,
})
export class GapExercise {
  readonly gaps = input.required<Exercise[]>();
  readonly wordBank = input.required<string>();
  readonly answers = signal<Record<number, string>>({});
  readonly checked = signal(false);
  readonly score = computed(() => this.gaps().filter((_, i) => this.correct(i)).length);
  correct(i: number) {
    return (
      (this.answers()[i] || '').trim().toLowerCase().normalize('NFC') === this.gaps()[i].solution
    );
  }
  edit(i: number, event: Event) {
    this.checked.set(false);
    this.answers.update((items) => ({ ...items, [i]: (event.target as HTMLInputElement).value }));
  }
}

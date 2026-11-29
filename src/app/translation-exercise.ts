import { Component, computed, input, signal } from '@angular/core';
import { Reading } from './reading';
import { Exercise } from './course-model';
@Component({
  selector: 'app-translation-exercise',
  imports: [Reading],
  template: `
    <h3>Переклади іспанською</h3>
    <p>Скажи свій варіант і відкрий зразок відповіді.</p>
    <button class="secondary" (click)="toggleAll()">
      {{ allShown() ? 'Приховати всі відповіді' : 'Показати всі відповіді' }}
    </button>
    @for (item of translations(); track item.prompt; let i = $index) {
      <div class="translation">
        <button [attr.aria-expanded]="shown().includes(i)" (click)="toggle(i)">
          {{ i + 1 }}. {{ item.prompt }}
          <span aria-hidden="true">{{ shown().includes(i) ? '−' : '+' }}</span>
        </button>
        @if (shown().includes(i)) {
          <p lang="es">{{ item.solution }}</p>
          @if (item.reading && item.ipa) {
            <p class="reading-uk">{{ item.reading }}</p>
            <p class="reading-ipa">/{{ item.ipa }}/</p>
          } @else {
            <app-reading [text]="item.solution" />
          }
        }
      </div>
    }
  `,
})
export class TranslationExercise {
  readonly translations = input.required<Exercise[]>();
  readonly shown = signal<number[]>([]);
  readonly allShown = computed(() => this.shown().length === this.translations().length);
  toggleAll() {
    this.shown.set(this.allShown() ? [] : this.translations().map((_, i) => i));
  }
  toggle(i: number) {
    this.shown.update((items) =>
      items.includes(i) ? items.filter((v) => v !== i) : [...items, i],
    );
  }
}

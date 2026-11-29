import { Component, computed, input, output, signal } from '@angular/core';

interface Exercise {
  prompt: string;
  solution: string;
}

@Component({
  selector: 'app-practice',
  template: `
    <h3>Прочитай уголос</h3>
    <p>Прочитай слово самостійно, потім натисни, щоб звірити вимову.</p>
    <div class="word-grid">
      @for (word of words(); track word) {
        <button lang="es" (click)="listen.emit(word)">{{ word }}</button>
      }
    </div>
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
        }
      </div>
    }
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
          <strong>{{ correct(i) ? '✓ Правильно' : 'Відповідь — ' + item.solution }}</strong>
        }
      </div>
    }
    <button class="secondary" (click)="checked.set(true)">Перевірити відповіді</button>
    @if (checked()) {
      <p role="status">Правильних відповідей {{ score() }} з {{ gaps().length }}.</p>
    }
  `,
})
export class Practice {
  readonly words = input.required<string[]>();
  readonly wordBank = input.required<string>();
  readonly translations = input.required<Exercise[]>();
  readonly gaps = input.required<Exercise[]>();
  readonly listen = output<string>();
  readonly shown = signal<number[]>([]);
  readonly answers = signal<Record<number, string>>({});
  readonly checked = signal(false);
  readonly allShown = computed(() => this.shown().length === this.translations().length);
  readonly score = computed(() => this.gaps().filter((_, i) => this.correct(i)).length);
  toggleAll() {
    this.shown.set(this.allShown() ? [] : this.translations().map((_, i) => i));
  }
  toggle(i: number) {
    this.shown.update((items) =>
      items.includes(i) ? items.filter((v) => v !== i) : [...items, i],
    );
  }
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

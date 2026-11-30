import { Component, computed, input, linkedSignal } from '@angular/core';
import { Reading } from './reading';

import { Letter } from './course-model';
@Component({
  selector: 'app-alphabet',
  imports: [Reading],
  template: `<div class="alphabet">
      @for (l of letters(); track l.letter; let i = $index) {
        <button
          [class.selected]="index() === i"
          [attr.aria-pressed]="index() === i"
          (click)="index.set(i)"
          lang="es"
        >
          <b>{{ l.letter }}</b><small>{{ l.name }}</small>
        </button>
      }
    </div>
    @if (selected(); as l) {
      <div class="letter-detail" aria-live="polite">
        <span class="big-letter" lang="es">{{ l.letter }}{{ l.letter.toLowerCase() }}</span>
        <div>
          <strong
            >Назва літери · <span lang="es">{{ l.name }}</span></strong
          ><app-reading [text]="l.name" />
        </div>
        <div>
          <strong lang="es">{{ l.word }}</strong> · {{ l.translation
          }}<app-reading [text]="l.word" />
          <p>{{ l.note }}</p>
        </div>
      </div>
    }`,
})
export class Alphabet {
  readonly letters = input.required<Letter[]>();
  readonly index = linkedSignal({ source: this.letters, computation: () => 0 });
  readonly selected = computed(() => this.letters()[this.index()]);
}

import { Component, input } from '@angular/core';
import { Exercise } from './course-model';
import { Reading } from './reading';
import { TranslationExercise } from './translation-exercise';
import { GapExercise } from './gap-exercise';
@Component({
  selector: 'app-practice',
  imports: [Reading, TranslationExercise, GapExercise],
  template: ` <h3>Прочитай уголос</h3>
    <p>Вимов слово самостійно. Відкрий картку, щоб звірити наголос і звуки.</p>
    <div class="word-grid">
      @for (word of words(); track word) {
        <details>
          <summary lang="es">{{ word }}</summary>
          <app-reading [text]="word" />
        </details>
      }
    </div>
    <app-translation-exercise [translations]="translations()" /><app-gap-exercise
      [gaps]="gaps()"
      [wordBank]="wordBank()"
    />`,
})
export class Practice {
  readonly words = input.required<string[]>();
  readonly gaps = input.required<Exercise[]>();
  readonly wordBank = input.required<string>();
  readonly translations = input.required<Exercise[]>();
}

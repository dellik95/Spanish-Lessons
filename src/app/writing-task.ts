import { Component, input, linkedSignal } from '@angular/core';
import { Mission } from './course-model';

@Component({
  selector: 'app-writing-task',
  template: ` <section class="mission">
    <span class="overline">Самостійна робота</span>
    <h3>{{ task().title }}</h3>
    <p>{{ task().prompt }}</p>
    <label
      >Твоя чернетка<textarea
        lang="es"
        rows="4"
        [value]="draft()"
        (input)="edit($event)"
      ></textarea>
    </label>
    <details>
      <summary>Як перевірити свою роботу</summary>
      <ul>
        @for (line of task().criteria; track line) {
          <li>{{ line }}</li>
        }
      </ul>
    </details>
  </section>`,
})
export class WritingTask {
  readonly task = input.required<Mission>();
  readonly lessonId = input.required<string>();
  readonly draft = linkedSignal(() => {
    const key = 'hola-draft/' + this.lessonId();
    try {
      return localStorage.getItem(key) ?? '';
    } catch {
      return '';
    }
  });
  edit(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    this.draft.set(value);
    try {
      localStorage.setItem('hola-draft/' + this.lessonId(), value);
    } catch {}
  }
}

import { Component, computed, input, signal } from '@angular/core';
import { Reading } from './reading';
import { ReviewList } from './course-model';
import { readMarkers, writeMarkers } from './progress';

@Component({
  selector: 'app-checklist',
  imports: [Reading],
  template: ` @for (list of lists(); track list.title; let i = $index) {
    <details class="reference">
      <summary>{{ list.title }} · {{ counts()[i] }} / {{ list.items.length }}</summary>
      @for (item of list.items; track item.term) {
        <label class="review-item"
          ><input type="checkbox" [checked]="knows(item.term)" (change)="toggle(item.term)" />
          <span
            >{{ item.term }}
            @if (item.meaning) {
              <small> · {{ item.meaning }}</small
              ><app-reading [text]="item.term" />
            }</span
        ></label>
      }
    </details>
  }`,
})
export class Checklist {
  readonly lists = input.required<ReviewList[]>();
  readonly lessonId = input.required<string>();
  private readonly learned = signal(readMarkers('hola-learned'));
  readonly counts = computed(() =>
    this.lists().map((list) => list.items.filter((item) => this.knows(item.term)).length),
  );
  knows(term: string) {
    return this.learned().includes(this.lessonId() + '/' + term);
  }
  toggle(term: string) {
    const id = this.lessonId() + '/' + term;
    this.learned.update((items) =>
      items.includes(id) ? items.filter((v) => v !== id) : [...items, id],
    );
    writeMarkers('hola-learned', this.learned());
  }
}

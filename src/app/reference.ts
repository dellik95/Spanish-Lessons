import { Component, input } from '@angular/core';
import { Hint } from './hint';
import hints from '../data/hints.json';
import { Reading } from './reading';

import { Block } from './course-model';
@Component({
  selector: 'app-reference',
  imports: [Reading, Hint],
  template: `@for (block of blocks(); track block.title; let first = $first) {
    <details class="reference" [open]="first">
      <summary>{{ block.title }}</summary>
      @if (block.notes.length) {
        <div class="learning-note">
          <strong>Зверни увагу</strong>
          @for (note of block.notes; track note) {
            <p>{{ note }}</p>
          }
        </div>
      }
      @for (table of block.tables; track $index) {
        @if (table.readingColumns.length || table.headers.includes('МФА')) {
          <app-hint [hint]="hints.pronunciation" />
        }
        <div class="table-scroll" tabindex="0" role="region" [attr.aria-label]="block.title">
          <table [class.phonetic-table]="table.headers.includes('МФА')">
            <thead>
              <tr>
                @for (h of table.headers; track $index) {
                  <th scope="col">{{ h }}</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of table.rows; track $index) {
                <tr>
                  @for (cell of row; track $index; let i = $index) {
                    <td
                      [attr.data-label]="table.headers[i]"
                      [attr.lang]="table.headers[i] === 'Іспанська' ? 'es' : null"
                    >
                      @if (table.readingColumns.includes(i)) {
                        <span lang="es">{{ cell }}</span><app-reading [text]="cell" />
                      } @else {
                        {{ cell }}
                      }
                    </td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </details>
  }`,
})
export class Reference {
  readonly hints = hints;
  readonly blocks = input.required<Block[]>();
}

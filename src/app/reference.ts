import { Component, input, output } from '@angular/core';

interface Block {
  title: string;
  notes: string[];
  tables: { headers: string[]; rows: string[][]; audio: number }[];
}

@Component({
  selector: 'app-reference',
  template: `@for (block of blocks(); track block.title; let first = $first) {
    <details class="reference" [open]="first">
      <summary>{{ block.title }}</summary>
      @for (note of block.notes; track note) {
        <p>{{ note }}</p>
      }
      @for (table of block.tables; track $index) {
        <div class="table-scroll" tabindex="0" role="region" [attr.aria-label]="block.title">
          <table>
            <thead>
              <tr>
                @for (h of table.headers; track $index) {
                  <th scope="col">{{ h }}</th>
                }
                @if (table.audio >= 0) {
                  <th scope="col">Звук</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of table.rows; track $index) {
                <tr>
                  @for (cell of row; track $index; let i = $index) {
                    <td [attr.lang]="i === table.audio ? 'es' : null">{{ cell }}</td>
                  }
                  @if (table.audio >= 0) {
                    <td>
                      <button
                        class="sound"
                        [attr.aria-label]="'Послухати ' + row[table.audio]"
                        (click)="listen.emit(row[table.audio])"
                      >
                        <svg class="icon" aria-hidden="true"><use href="icons.svg#sound" /></svg>
                      </button>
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
  readonly blocks = input.required<Block[]>();
  readonly listen = output<string>();
}

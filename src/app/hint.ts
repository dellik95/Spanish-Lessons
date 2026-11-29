import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-hint',
  host: { '(document:keydown.escape)': 'dismiss()' },
  template: ` <div class="hint-disclosure" (pointerenter)="enter($event)" (pointerleave)="leave()">
    <button
      type="button"
      class="hint-trigger"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="id"
      (focus)="keyboardFocus($event)"
      (blur)="dismiss()"
      (click)="toggle()"
    >
      <span aria-hidden="true">?</span>{{ hint().label }}
    </button>
    <div [id]="id" class="hint-panel" [hidden]="!open()">{{ hint().text }}</div>
  </div>`,
})
export class Hint {
  private static nextId = 0;
  readonly id = 'lesson-hint-' + Hint.nextId++;
  readonly hint = input.required<{ label: string; text: string }>();
  readonly open = signal(false);
  private pinned = false;
  enter(event: PointerEvent) {
    if (event.pointerType === 'mouse') this.open.set(true);
  }
  leave() {
    if (!this.pinned) this.open.set(false);
  }
  keyboardFocus(event: FocusEvent) {
    if ((event.target as HTMLElement).matches(':focus-visible')) this.open.set(true);
  }
  toggle() {
    this.pinned = !this.pinned;
    this.open.set(this.pinned);
  }
  dismiss() {
    this.pinned = false;
    this.open.set(false);
  }
}

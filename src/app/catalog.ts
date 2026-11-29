import { Component, computed, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import entries from '../data/catalog.json';
import { CourseEntry } from './course-model';

@Component({
  selector: 'app-catalog',
  imports: [RouterLink, NgOptimizedImage],
  template: ` <section class="catalog" animate.enter="page-arrival">
    <h1>Мої уроки</h1>
    <p>
      Уроки 1–15 утворюють послідовний курс. Далі — довідник і тематичні заняття для поглиблення
      знань.
    </p>
    <label class="search-label"
      >Знайти урок<input
        type="search"
        placeholder="Номер або тема"
        [value]="query()"
        (input)="search($event)"
    /></label>
    <div class="filters" role="group" aria-label="Частина курсу">
      @for (group of groups; track group.label) {
        <button [attr.aria-pressed]="range() === group" (click)="range.set(group)">
          {{ group.label }}
        </button>
      }
    </div>
    <div class="catalog-grid">
      @for (item of matches(); track item.number) {
        <a class="course-card" [routerLink]="['/lesson', item.number]">
          <div class="postcard-preview">
            <img [ngSrc]="'thumbnails/' + item.image" width="520" height="260" alt="" /><span
              lang="es"
              >{{ item.place }}</span
            >
          </div>
          <div class="card-copy">
            <span class="overline"
              >{{ item.number === 16 ? 'Довідник' : 'Урок' }} {{ item.number }}</span
            >
            <h2>{{ item.title }}</h2>
            <p>{{ item.intro }}</p>
          </div></a
        >
      } @empty {
        <p>За цим запитом уроків не знайдено.</p>
      }
    </div>
  </section>`,
})
export class Catalog {
  readonly groups = [
    { label: 'Усі', first: 1, last: Infinity },
    { label: 'Основний курс', first: 1, last: 15 },
    { label: 'Довідник', first: 16, last: 16 },
    { label: 'Тематичні уроки', first: 17, last: Infinity },
  ];
  readonly range = signal(this.groups[0]);
  readonly entries: CourseEntry[] = entries;
  readonly query = signal('');
  readonly matches = computed(() => {
    const q = this.query().trim().toLocaleLowerCase('uk');
    return this.entries.filter(
      (item) =>
        item.number >= this.range().first &&
        item.number <= this.range().last &&
        (item.number + ' ' + item.title + ' ' + item.intro).toLocaleLowerCase('uk').includes(q),
    );
  });
  search(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }
}

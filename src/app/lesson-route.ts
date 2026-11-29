import { Component, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LessonView } from './lesson-view';
import { CourseEntry, Lesson, Section, Unit } from './course-model';
import catalog from '../data/catalog.json';

export async function loadLesson(number: string): Promise<Lesson> {
  const entry = (catalog as CourseEntry[]).find((item) => String(item.number) === number);
  if (!entry) throw new Error('Невідомий номер уроку.');
  if (entry.number === 1) {
    const data = await import('../data/course.json');
    return { ...data.default[0], ...entry };
  }
  const file = number.padStart(2, '0');
  const unit: Pick<Unit, 'blocks' | 'questions' | 'mission'> = (
    await import(`../data/units/unit-${file}.json`)
  ).default;
  const sections: Section[] = unit.blocks.map((block, index) => ({
    id: 'topic-' + (index + 1),
    label: block.title,
    title: block.title,
    description: '',
    icon: 'book',
    blocks: [
      {
        title: 'Пояснення та приклади',
        notes: block.notes,
        tables: [
          {
            headers: ['Іспанська', 'Переклад', 'Читання українською', 'МФА'],
            rows: block.examples.map(([es, uk, reading, ipa]) => [
              es,
              uk,
              reading,
              '/' + ipa + '/',
            ]),
            readingColumns: [],
          },
        ],
      },
    ],
  }));
  const translations = unit.blocks
    .flatMap((block) => block.examples.slice(-2))
    .map(([solution, prompt, reading, ipa]) => ({ solution, prompt, reading, ipa }));
  sections.push({
    id: 'practice',
    label: 'Практика перекладу',
    title: 'Скажи іспанською',
    description:
      'Прочитай фразу українською й переклади її вголос. Потім звір свій варіант зі зразком.',
    icon: 'chat',
    blocks: [],
    translations,
    mission: unit.mission,
  });
  sections.push({
    id: 'quiz',
    label: 'Самоперевірка',
    title: 'Перевір себе',
    description: 'Вибери відповідь і прочитай пояснення.',
    icon: 'checklist',
    blocks: [],
    questions: unit.questions,
  });
  return {
    ...entry,
    sections,
    duration: 'Блоків: ' + unit.blocks.length,
    level: entry.number <= 16 ? 'Початковий курс' : 'Тематичне заняття',
    image: 'sevilla.webp',
    place: 'Sevilla, España',
  };
}
@Component({
  selector: 'app-lesson-route',
  imports: [LessonView, RouterLink],
  template: ` @if (lessonData.hasValue()) {
      <app-lesson-view [lesson]="lessonData.value()" />
    } @else if (lessonData.error()) {
      <section class="catalog">
        <h1>Урок не відкрився</h1>
        <p>Перевір номер уроку або спробуй завантажити його ще раз.</p>
        <button class="secondary" (click)="lessonData.reload()">Повторити</button>
        <a routerLink="/lessons">До каталогу</a>
      </section>
    } @else {
      <p role="status">Завантаження уроку…</p>
    }`,
})
export class LessonRoute {
  readonly number = input.required<string>();
  readonly lessonData = resource({
    params: () => this.number(),
    loader: ({ params }) => loadLesson(params),
  });
}

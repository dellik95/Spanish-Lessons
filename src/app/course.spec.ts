import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { appConfig } from './app.config';
import { loadLesson } from './lesson-route';
import catalog from '../data/catalog.json';
import { readingFor } from './reading';

describe('course material', () => {
  it('loads every catalog entry and validates examples, readings and quiz keys', async () => {
    expect(catalog.slice(0, 35).map((item) => item.number)).toEqual(
      Array.from({ length: 35 }, (_, i) => i + 1),
    );
    expect(new Set(catalog.map((entry) => entry.image)).size).toBe(catalog.length);
    expect(new Set(catalog.map((entry) => entry.place)).size).toBe(catalog.length);
    for (const entry of catalog) {
      const lesson = await loadLesson(String(entry.number));
      expect(lesson.title).toBe(entry.title);
      expect(lesson.image).toBe(entry.image);
      expect(lesson.place).toBe(entry.place);
      expect(new Set(lesson.sections.map((s) => s.id)).size).toBe(lesson.sections.length);
      const quiz = lesson.sections.at(-1)?.questions ?? [];
      expect(quiz.length).toBeGreaterThanOrEqual(5);
      for (const q of quiz) {
        expect(q.options[q.answer]).toBeTruthy();
        expect(q.why.trim()).not.toBe('');
      }
      for (const section of lesson.sections) {
        for (const letter of section.letters ?? []) {
          expect(readingFor(letter.name)).toBeTruthy();
          expect(readingFor(letter.word)).toBeTruthy();
        }
        for (const word of section.words ?? []) expect(readingFor(word)).toBeTruthy();
        for (const block of section.blocks)
          for (const table of block.tables)
            for (const row of table.rows) {
              expect(row.length).toBe(table.headers.length);
              for (const i of table.readingColumns) expect(readingFor(row[i]), row[i]).toBeTruthy();
              if (entry.number !== 1) {
                expect(row[2]).toMatch(/[а-яіїєґ]/iu);
                expect(row[3]).toMatch(/^\/.+\/$/u);
              }
            }
      }
    }
  });

  it('opens a deep link, the searchable catalog, and another lesson', async () => {
    await TestBed.configureTestingModule({ providers: appConfig.providers }).compileComponents();
    const harness = await RouterTestingHarness.create('/lesson/12');
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain(catalog[11].title);
    await harness.navigateByUrl('/lessons');
    const page = harness.routeNativeElement!;
    const search = page.querySelector('input')!;
    search.value = '35';
    search.dispatchEvent(new Event('input'));
    await harness.fixture.whenStable();
    const cards = page.querySelectorAll<HTMLAnchorElement>('.course-card');
    expect(cards).toHaveLength(1);
    cards[0].click();
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain(catalog[34].title);
  });
});

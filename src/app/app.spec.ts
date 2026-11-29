import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Spanish lessons', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('opens all alphabet cards and their examples', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const letters = page.querySelectorAll<HTMLButtonElement>('.alphabet button');
    expect(letters).toHaveLength(27);
    letters[14].click();
    await fixture.whenStable();
    expect(page.querySelector('.letter-detail')?.textContent).toContain('niño');
  });

  it('lets a learner complete the lesson, see corrections and retry the quiz', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    async function click(selector: string, index = 0) {
      page.querySelectorAll<HTMLButtonElement>(selector)[index].click();
      await fixture.whenStable();
    }
    for (let section = 0; section < 3; section++) await click('.primary');
    for (let question = 0; question < 5; question++) {
      await click('.answers button');
      expect(page.querySelector('.answers .correct')).toBeTruthy();
      await click('app-quiz .primary');
    }
    expect(page.querySelector('app-quiz')?.textContent).toContain('2 з 5');
    expect(fixture.componentInstance.done()).toBe(4);
    await click('app-quiz .primary');
    expect(page.querySelector('app-quiz')?.textContent).toContain('Запитання 1');
    expect(TestBed.createComponent(App).componentInstance.done()).toBe(4);
  });
});

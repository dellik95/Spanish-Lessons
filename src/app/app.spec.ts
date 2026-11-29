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
    for (let section = 0; section < 9; section++) await click('.primary');
    for (let question = 0; question < 12; question++) {
      await click('.answers button');
      expect(page.querySelector('.answers .correct')).toBeTruthy();
      await click('app-quiz .primary');
    }
    expect(page.querySelector('app-quiz')?.textContent).toContain('2 з 12');
    expect(fixture.componentInstance.done()).toBe(10);
    await click('app-quiz .primary');
    expect(page.querySelector('app-quiz')?.textContent).toContain('Запитання 1');
    expect(TestBed.createComponent(App).componentInstance.done()).toBe(10);
  });
  it('reveals translations, checks typed answers and remembers vocabulary', async () => {
    const fixture = TestBed.createComponent(App);
    const page: HTMLElement = fixture.nativeElement;
    const app = fixture.componentInstance;
    app.openPart(7, false);
    await fixture.whenStable();
    page.querySelector<HTMLButtonElement>('.translation button')!.click();
    await fixture.whenStable();
    expect(page.querySelector('.translation p')?.textContent).toContain('¿Qué tal?');
    const firstGap = page.querySelector<HTMLInputElement>('.gap input')!;
    firstGap.value = ' DÍAS ';
    firstGap.dispatchEvent(new Event('input'));
    page.querySelectorAll<HTMLButtonElement>('app-practice .secondary')[1].click();
    await fixture.whenStable();
    expect(page.querySelector('app-practice [role=status]')?.textContent).toContain('1 з 10');
    app.openPart(8, false);
    await fixture.whenStable();
    const items = page.querySelectorAll<HTMLInputElement>('.review-item input');
    expect(items.length).toBe(43);
    items[0].click();
    expect(TestBed.createComponent(App).componentInstance.knows('Hola')).toBe(true);
  });
});

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withHashLocation,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      [
        { path: 'lessons', loadComponent: () => import('./catalog').then((m) => m.Catalog) },
        {
          path: 'lesson/:number',
          loadComponent: () => import('./lesson-route').then((m) => m.LessonRoute),
        },
        { path: '', pathMatch: 'full', redirectTo: 'lesson/1' },
        { path: '**', redirectTo: 'lessons' },
      ],
      withHashLocation(),
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
  ],
};

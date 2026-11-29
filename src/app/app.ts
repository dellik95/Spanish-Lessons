import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage, RouterLink, RouterOutlet],
  template: ` <header>
      <div class="wrap top">
        <a class="brand" routerLink="/lessons" aria-label="¡Hola! До списку уроків"
          ><img ngSrc="mark.svg" alt="" width="40" height="40" /><b lang="es">¡Hola!</b></a
        ><span class="strap">Іспанська українською</span
        ><a class="course-btn" routerLink="/lessons"
          ><svg class="icon" aria-hidden="true"><use href="icons.svg#book" /></svg>Мої уроки</a
        >
      </div>
    </header>
    <main class="wrap"><router-outlet /></main>
    <footer class="wrap"><b lang="es">¡Hola!</b> Іспанська українською</footer>`,
})
export class App {}

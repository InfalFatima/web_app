import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Header } from './header/header';   
import { Footer } from './footer/footer';   

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HttpClientModule,
    Header,  
    Footer  
  ],
  template: `
    <app-header></app-header>

    <div class="container mt-3">
      <router-outlet></router-outlet>
    </div>

    <app-footer></app-footer>
  `
})
export class AppComponent {}



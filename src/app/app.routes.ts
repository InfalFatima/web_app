import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { ShopComponent } from './shop/shop';
import { NotFound } from './not-found/not-found';
import { Header } from './header/header';
import { Footer } from './footer/footer';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: ' not-found', component: NotFound },
  { path: 'shop/:user', component: ShopComponent },
  { path: '**', component: NotFound },
   { path: 'header', component: Header },
  { path: 'footer', component: Footer }
];



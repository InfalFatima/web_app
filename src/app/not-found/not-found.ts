import { Component } from '@angular/core';

@Component({
   selector: 'app-not-found',
  template: `
    <div style="text-align:center; margin-top:50px">
      <h1>404</h1>
      <p>Page Not Found</p>
      <a routerLink="/">Go to Shop</a>
    </div>
  `
})
export class NotFound {

}

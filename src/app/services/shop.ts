import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ShopService {

  private apiUrl = 'https://fakestoreapi.com';

  constructor(private http: HttpClient) {}

  // GET all products
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/products`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Error handling
  handleError(error: HttpErrorResponse) {
    console.error(error);
    return throwError(() => 'Something went wrong while fetching products');
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ShopService } from '../services/shop';

@Component({
  standalone: true,
  selector: 'app-shop',
  templateUrl: './shop.html',
  styleUrls: ['./shop.css'],
  imports: [CommonModule, FormsModule]
})
export class ShopComponent implements OnInit {

  user = '';
  showForm = false;

  loading = false;          
  errorMsg = '';

  products: any[] = [];

  newProduct = {
    name: '',
    price: 0
  };

  constructor(
    private route: ActivatedRoute,
    private shopService: ShopService
  ) {
    this.user = this.route.snapshot.paramMap.get('user') || '';
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.errorMsg = '';

    this.shopService.getProducts().subscribe({
      next: (data: any[]) => {
        this.products = data.map(p => ({
          id: p.id ?? Date.now() + Math.random(), // fallback id
          title: p.title ?? p.name,
          price: p.price
        }));

        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Failed to load products.';
        this.loading = false;
      }
    });
  }

  addProduct() {
    if (!this.newProduct.name || this.newProduct.price <= 0) return;

    this.products.unshift({
      id: Date.now(),
      title: this.newProduct.name,
      price: this.newProduct.price
    });

    this.newProduct = { name: '', price: 0 };
    this.showForm = false;
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
  
}

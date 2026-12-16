import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="space-y-6">
      <!-- Banner -->
      <div class="bg-gradient-to-r from-blue-900 to-indigo-900 p-8 rounded-2xl border border-blue-800/50 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span class="text-xs font-semibold uppercase tracking-wider text-blue-400">Enterprise Hardware</span>
          <h1 class="text-3xl font-extrabold text-white mt-1">High Performance Tech Storefront</h1>
          <p class="text-slate-300 text-sm mt-2 max-w-xl">Explore developer tools, workstation peripherals, and pro audio gear engineered for peak productivity.</p>
        </div>
      </div>

      <!-- Filter & Search Bar -->
      <div class="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div class="w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search products..." 
            [(ngModel)]="searchTerm"
            (ngModelChange)="onFilterChange()"
            class="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div class="flex gap-3 w-full md:w-auto">
          <select 
            [(ngModel)]="selectedCategory" 
            (ngModelChange)="onFilterChange()"
            class="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500 flex-1 md:flex-none"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Audio">Audio</option>
            <option value="Wearables">Wearables</option>
            <option value="Accessories">Accessories</option>
          </select>

          <select 
            [(ngModel)]="sortBy" 
            (ngModelChange)="onFilterChange()"
            class="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500 flex-1 md:flex-none"
          >
            <option value="rating">Top Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <!-- Product Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let product of products$ | async" class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition flex flex-col">
          <img [src]="product.image" [alt]="product.name" class="h-48 w-full object-cover bg-slate-950">
          <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <div class="flex justify-between items-start mb-2">
                <span class="text-xs font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">{{ product.category }}</span>
                <span class="text-xs text-amber-400 font-bold">★ {{ product.rating }}</span>
              </div>
              <h3 class="font-bold text-lg text-white line-clamp-1">{{ product.name }}</h3>
              <p class="text-xs text-slate-400 mt-2 line-clamp-2">{{ product.description }}</p>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-800">
              <span class="text-xl font-extrabold text-white">{{ '$' }}{{ product.price.toFixed(2) }}</span>
              <button 
                (click)="addToCart(product)"
                [disabled]="!product.inStock"
                class="px-4 py-2 rounded-lg text-sm font-semibold transition bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50"
              >
                {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CatalogComponent {
  products$: Observable<Product[]>;
  searchTerm = '';
  selectedCategory = 'All';
  sortBy: 'price-asc' | 'price-desc' | 'rating' = 'rating';

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {
    this.products$ = this.productService.filteredProducts$;
  }

  onFilterChange(): void {
    this.productService.updateFilter({
      searchTerm: this.searchTerm,
      category: this.selectedCategory,
      sortBy: this.sortBy
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}

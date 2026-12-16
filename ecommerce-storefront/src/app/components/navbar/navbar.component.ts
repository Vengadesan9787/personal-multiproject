import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a routerLink="/" class="flex items-center space-x-3 text-white font-bold text-xl tracking-tight">
          <div class="bg-blue-600 p-2 rounded-lg text-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <span>Vengadesan Store</span>
        </a>

        <nav class="flex items-center space-x-6 text-sm font-medium">
          <a routerLink="/" routerLinkActive="text-blue-400" [routerLinkActiveOptions]="{exact: true}" class="text-slate-300 hover:text-white transition">Catalog</a>
          <a routerLink="/cart" class="relative text-slate-300 hover:text-white transition flex items-center gap-2">
            <span>Cart</span>
            <span *ngIf="(itemCount$ | async) as count" class="bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {{ count }}
            </span>
          </a>
        </nav>
      </div>
    </header>
  `
})
export class NavbarComponent {
  itemCount$: Observable<number>;

  constructor(private cartService: CartService) {
    this.itemCount$ = this.cartService.itemCount$;
  }
}

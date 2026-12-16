import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <h1 class="text-2xl font-bold text-white">Your Shopping Cart</h1>

      <div *ngIf="(cartItems$ | async) as items">
        <div *ngIf="items.length > 0; else emptyCart" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Cart Item List -->
          <div class="md:col-span-2 space-y-4">
            <div *ngFor="let item of items" class="bg-slate-900 p-4 rounded-xl border border-slate-800 flex gap-4 items-center">
              <img [src]="item.product.image" [alt]="item.product.name" class="w-20 h-20 object-cover rounded-lg bg-slate-950">
              <div class="flex-1 min-w-0">
                <h3 class="font-bold text-white text-sm truncate">{{ item.product.name }}</h3>
                <p class="text-xs text-slate-400 mt-1">{{ '$' }}{{ item.product.price.toFixed(2) }} each</p>
                
                <div class="flex items-center space-x-3 mt-3">
                  <button (click)="updateQuantity(item.product.id, item.quantity - 1)" class="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center text-xs font-bold">-</button>
                  <span class="text-xs font-semibold text-white">{{ item.quantity }}</span>
                  <button (click)="updateQuantity(item.product.id, item.quantity + 1)" class="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center text-xs font-bold">+</button>
                </div>
              </div>

              <div class="text-right">
                <p class="font-bold text-white text-sm">{{ '$' }}{{ (item.product.price * item.quantity).toFixed(2) }}</p>
                <button (click)="removeItem(item.product.id)" class="text-xs text-red-400 hover:underline mt-2 block">Remove</button>
              </div>
            </div>
          </div>

          <!-- Cart Summary -->
          <div class="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4 h-fit">
            <h3 class="font-bold text-lg text-white border-b border-slate-800 pb-3">Order Summary</h3>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span class="text-white font-medium">{{ '$' }}{{ (subtotal$ | async)?.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>Estimated Shipping</span>
                <span class="text-emerald-400 font-medium">FREE</span>
              </div>
            </div>

            <div class="border-t border-slate-800 pt-3 flex justify-between font-extrabold text-lg text-white">
              <span>Total</span>
              <span>{{ '$' }}{{ (subtotal$ | async)?.toFixed(2) }}</span>
            </div>

            <a 
              routerLink="/checkout" 
              class="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg text-center block transition text-sm"
            >
              Proceed to Checkout
            </a>
          </div>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="bg-slate-900 p-12 text-center rounded-xl border border-slate-800 space-y-4">
          <p class="text-slate-400">Your cart is currently empty.</p>
          <a routerLink="/" class="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-500">
            Browse Storefront
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class CartComponent {
  cartItems$: Observable<CartItem[]>;
  subtotal$: Observable<number>;

  constructor(private cartService: CartService) {
    this.cartItems$ = this.cartService.cartItems$;
    this.subtotal$ = this.cartService.subtotal$;
  }

  updateQuantity(productId: string, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: string): void {
    this.cartService.removeFromCart(productId);
  }
}

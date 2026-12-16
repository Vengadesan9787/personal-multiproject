import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  itemCount$: Observable<number> = this.cartItems$.pipe(
    map(items => items.reduce((total, i) => total + i.quantity, 0))
  );

  subtotal$: Observable<number> = this.cartItems$.pipe(
    map(items => items.reduce((total, i) => total + (i.product.price * i.quantity), 0))
  );

  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = [...this.cartItemsSubject.value];
    const existingIndex = currentItems.findIndex(item => item.product.id === product.id);

    if (existingIndex > -1) {
      currentItems[existingIndex].quantity += quantity;
    } else {
      currentItems.push({ product, quantity });
    }
    this.cartItemsSubject.next(currentItems);
  }

  updateQuantity(productId: string, quantity: number): void {
    let currentItems = [...this.cartItemsSubject.value];
    if (quantity <= 0) {
      currentItems = currentItems.filter(item => item.product.id !== productId);
    } else {
      const item = currentItems.find(i => i.product.id === productId);
      if (item) item.quantity = quantity;
    }
    this.cartItemsSubject.next(currentItems);
  }

  removeFromCart(productId: string): void {
    const updated = this.cartItemsSubject.value.filter(item => item.product.id !== productId);
    this.cartItemsSubject.next(updated);
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
  }

  get CartCount(): number {
    return this.cartItemsSubject.value.reduce((acc, curr) => acc + curr.quantity, 0);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-2xl mx-auto bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-6">
      <div class="border-b border-slate-800 pb-4">
        <h1 class="text-2xl font-bold text-white">Secure Express Checkout</h1>
        <p class="text-xs text-slate-400 mt-1">Complete your shipping and payment verification.</p>
      </div>

      <div *ngIf="orderPlaced" class="p-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-center space-y-3">
        <h3 class="text-xl font-bold">Order Confirmed!</h3>
        <p class="text-sm">Your order #APX-{{ orderId }} has been dispatched to fulfillment.</p>
      </div>

      <form *ngIf="!orderPlaced" [formGroup]="checkoutForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold uppercase text-slate-400 mb-1">First Name</label>
            <input type="text" formControlName="firstName" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500" />
            <span *ngIf="checkoutForm.get('firstName')?.invalid && checkoutForm.get('firstName')?.touched" class="text-xs text-red-400 mt-1 block">First name required</span>
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase text-slate-400 mb-1">Last Name</label>
            <input type="text" formControlName="lastName" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500" />
            <span *ngIf="checkoutForm.get('lastName')?.invalid && checkoutForm.get('lastName')?.touched" class="text-xs text-red-400 mt-1 block">Last name required</span>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase text-slate-400 mb-1">Email Address</label>
          <input type="email" formControlName="email" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500" />
          <span *ngIf="checkoutForm.get('email')?.invalid && checkoutForm.get('email')?.touched" class="text-xs text-red-400 mt-1 block">Valid email required</span>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase text-slate-400 mb-1">Shipping Address</label>
          <input type="text" formControlName="address" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500" />
          <span *ngIf="checkoutForm.get('address')?.invalid && checkoutForm.get('address')?.touched" class="text-xs text-red-400 mt-1 block">Address required</span>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase text-slate-400 mb-1">Credit Card Number</label>
          <input type="text" formControlName="cardNumber" placeholder="4532 •••• •••• 8892" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500" />
          <span *ngIf="checkoutForm.get('cardNumber')?.invalid && checkoutForm.get('cardNumber')?.touched" class="text-xs text-red-400 mt-1 block">Enter 16-digit card number</span>
        </div>

        <button 
          type="submit" 
          [disabled]="checkoutForm.invalid" 
          class="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition disabled:opacity-50 text-sm mt-4"
        >
          Authorize & Complete Purchase
        </button>
      </form>
    </div>
  `
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  orderPlaced = false;
  orderId = Math.floor(100000 + Math.random() * 900000);

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]]
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.valid) {
      this.orderPlaced = true;
      this.cartService.clearCart();
      setTimeout(() => this.router.navigate(['/']), 3500);
    }
  }
}

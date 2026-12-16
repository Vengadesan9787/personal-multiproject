import { TestBed } from '@angular/core/testing';
import { CartGuard } from './cart.guard';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';

describe('CartGuard Spec', () => {
  let guard: CartGuard;
  let cartServiceSpy: jasmine.SpyObj<CartService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    cartServiceSpy = jasmine.createSpyObj('CartService', [], { CartCount: 0 });
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        CartGuard,
        { provide: CartService, useValue: cartServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });
    guard = TestBed.inject(CartGuard);
  });

  it('should block navigation if cart is empty', () => {
    expect(guard.canActivate()).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/cart']);
  });
});

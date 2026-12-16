import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { Product } from '../models/product.model';

describe('CartService Spec', () => {
  let service: CartService;

  const mockProduct: Product = {
    id: 'p-1',
    name: 'Test Headphones',
    category: 'Audio',
    price: 100,
    rating: 5,
    image: '',
    description: '',
    inStock: true
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should initialize with empty cart', (done) => {
    service.cartItems$.subscribe(items => {
      expect(items.length).toBe(0);
      done();
    });
  });

  it('should add item and update totals', (done) => {
    service.addToCart(mockProduct, 2);
    service.subtotal$.subscribe(total => {
      expect(total).toBe(200);
      done();
    });
  });
});

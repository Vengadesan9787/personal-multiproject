import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product, FilterState } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([
    {
      id: 'prod-1',
      name: 'Apex Studio Pro Wireless Headphones',
      category: 'Audio',
      price: 299.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
      description: 'Active noise cancelling studio monitors with 40h battery life and lossless spatial audio.',
      inStock: true
    },
    {
      id: 'prod-2',
      name: 'Quantum Ergonomic Mechanical Keyboard',
      category: 'Electronics',
      price: 189.50,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
      description: 'Hot-swappable tactile switches with custom RGB illumination and aluminum frame.',
      inStock: true
    },
    {
      id: 'prod-3',
      name: 'Vanguard Ultra Smartwatch Series 8',
      category: 'Wearables',
      price: 349.00,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
      description: 'Precision heart monitoring, OLED retina display, and Titanium waterproof body.',
      inStock: true
    },
    {
      id: 'prod-4',
      name: 'EvoCharge 100W GaN Fast Desktop Hub',
      category: 'Accessories',
      price: 79.99,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&auto=format&fit=crop&q=60',
      description: 'Quad-port USB-C fast power station engineered for laptop and mobile workloads.',
      inStock: true
    },
    {
      id: 'prod-5',
      name: 'Horizon Curved UltraWide Monitor 34"',
      category: 'Electronics',
      price: 649.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60',
      description: '144Hz 1ms IPS gaming display with HDR600 and Thunderbolt 4 connectivity.',
      inStock: true
    },
    {
      id: 'prod-6',
      name: 'AcousticPulse Bluetooth Speaker',
      category: 'Audio',
      price: 129.95,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=60',
      description: '360-degree surround sound with IP67 water resistance and dual bass radiators.',
      inStock: false
    }
  ]);

  private filterStateSubject = new BehaviorSubject<FilterState>({
    searchTerm: '',
    category: 'All',
    sortBy: 'rating'
  });

  filterState$ = this.filterStateSubject.asObservable();

  // RxJS pipeline combining raw products + active filters
  filteredProducts$: Observable<Product[]> = combineLatest([
    this.productsSubject.asObservable(),
    this.filterStateSubject.asObservable()
  ]).pipe(
    map(([products, filter]) => {
      return products
        .filter(p => {
          const matchesSearch = p.name.toLowerCase().includes(filter.searchTerm.toLowerCase()) ||
                                p.description.toLowerCase().includes(filter.searchTerm.toLowerCase());
          const matchesCategory = filter.category === 'All' || p.category === filter.category;
          return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
          if (filter.sortBy === 'price-asc') return a.price - b.price;
          if (filter.sortBy === 'price-desc') return b.price - a.price;
          return b.rating - a.rating;
        });
    })
  );

  updateFilter(partialFilter: Partial<FilterState>): void {
    this.filterStateSubject.next({
      ...this.filterStateSubject.value,
      ...partialFilter
    });
  }

  getProductById(id: string): Product | undefined {
    return this.productsSubject.value.find(p => p.id === id);
  }
}

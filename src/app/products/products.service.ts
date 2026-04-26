import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'ლეპტოპი', category: 'ტექნიკა', price: 1200 },
  { id: 2, name: 'ტელეფონი', category: 'ტექნიკა', price: 800 },
  { id: 3, name: 'მაუსი', category: 'აქსესუარი', price: 45 },
  { id: 4, name: 'კლავიატურა', category: 'აქსესუარი', price: 90 },
  { id: 5, name: 'მონიტორი', category: 'ტექნიკა', price: 650 },
  { id: 6, name: 'ყურსასმენი', category: 'აქსესუარი', price: 120 },
];

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>(PRODUCTS);
  private searchSubject = new BehaviorSubject<string>('');

  filteredProducts$ = combineLatest([
    this.productsSubject,
    this.searchSubject
  ]).pipe(
    map(([products, search]) =>
      products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    )
  );

  setSearch(term: string): void {
    this.searchSubject.next(term);
  }
}
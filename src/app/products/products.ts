import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ProductService, Product } from './products.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products implements OnInit, OnDestroy {
  products: Product[] = [];
  searchTerm = '';

  private subscription!: Subscription;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.subscription = this.productService.filteredProducts$.subscribe(products => {
      this.products = products;
    });
  }

  onSearch(): void {
    this.productService.setSearch(this.searchTerm);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
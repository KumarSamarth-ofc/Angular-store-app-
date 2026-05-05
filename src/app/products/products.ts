import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api';
import {ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  errorMessage = '';

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.api.getProducts().subscribe({
      next: (data: any) => {
        console.log(data);

        this.products = data; 
        this.errorMessage = '';

        this.cdr.detectChanges(); // 👈 FORCE UI UPDATE --> because third party is updating the ui
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to load products.';
      },
    });
  }
}

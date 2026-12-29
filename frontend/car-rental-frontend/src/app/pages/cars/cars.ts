
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Car {
  _id: string;
  brand: string;
  model: string;
  year: number;
  pricePerDay: number;
  location: string;
  imageUrl: string;
  description: string;
  status: string;
}

@Component({
  selector: 'app-cars',
  imports: [RouterLink],
  templateUrl: './cars.html',
  styleUrl: './cars.scss'
})
export class Cars implements OnInit {
  cars: Car[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.http
      .get<{ count: number; cars: Car[] }>(
        'http://localhost:5000/api/cars'
      )
      .subscribe({
        next: (response) => {
          console.log('Cars received:', response);

          this.cars = response.cars;
          this.loading = false;

          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Cars API error:', error);

          this.errorMessage = 'Unable to load cars. Please try again.';
          this.loading = false;

          this.cdr.markForCheck();
        }
      });
  }
}

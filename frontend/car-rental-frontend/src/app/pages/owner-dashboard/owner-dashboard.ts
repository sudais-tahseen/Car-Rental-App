
import {
  Component,
  OnInit,
  ChangeDetectorRef,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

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
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './owner-dashboard.html',
  styleUrl: './owner-dashboard.scss'
})

export class OwnerDashboard implements OnInit {

  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  cars: Car[] = [];

  loading = true;
  errorMessage = '';

  // Load owner's cars when dashboard opens
  ngOnInit(): void {
    this.getMyCars();
  }

  // Get all cars belonging to logged-in owner
  getMyCars(): void {

    const token = this.authService.getToken();

    if (!token) {
      this.loading = false;
      this.errorMessage = 'Please login to view your cars.';
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<{ count: number; cars: Car[] }>(
      'http://localhost:5000/api/cars/my-cars',
      { headers }
    ).subscribe({

      next: (response) => {

        this.cars = response.cars || [];
        this.loading = false;

        console.log('My cars:', this.cars);

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Error fetching cars:', error);

        this.loading = false;
        this.errorMessage =
          error.error?.message || 'Unable to load your cars.';

        this.cdr.detectChanges();
      }

    });
  }

  // Delete a car
  deleteCar(carId: string): void {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this car?'
    );

    if (!confirmDelete) {
      return;
    }

    const token = this.authService.getToken();

    if (!token) {
      alert('Please login first.');
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.delete(
      `http://localhost:5000/api/cars/${carId}`,
      { headers }
    ).subscribe({

      next: () => {

        this.cars = this.cars.filter(
          car => car._id !== carId
        );

        alert('Car deleted successfully!');

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Delete car error:', error);

        alert(
          error.error?.message || 'Failed to delete car.'
        );

      }

    });
  }

}


import { Component, OnInit, inject } from '@angular/core';
import {
  RouterLink,
  ActivatedRoute,
  Router
} from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Car {
  _id: string;
  brand: string;
  model: string;
  year: number;
  pricePerDay: number;
  location: string;
  description: string;
  imageUrl: string;
  owner?: {
    fullName: string;
  };
}

@Component({
  selector: 'app-car-details',
  imports: [RouterLink],
  templateUrl: './car-details.html',
  styleUrl: './car-details.scss'
})
export class CarDetails implements OnInit {

  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  car: Car | null = null;
  loading = true;
  errorMessage = '';

  ngOnInit() {
    const carId = this.route.snapshot.paramMap.get('id');

    if (!carId) {
      this.errorMessage = 'Car ID not found.';
      this.loading = false;
      return;
    }

    this.http.get<{ car: Car }>(
      `http://localhost:5000/api/cars/${carId}`
    ).subscribe({
      next: (response) => {
        this.car = response.car;
        this.loading = false;
        console.log('Car details:', this.car);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to load car details.';
        this.loading = false;
      }
    });
  }

  bookCar(): void {
  if (!this.car?._id) {
    console.error('Car ID is missing');
    return;
  }

  this.router.navigate(['/booking'], {
    queryParams: {
      carId: this.car._id
    }
  });
}
}

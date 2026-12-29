
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-edit-car',
  imports: [FormsModule],
  templateUrl: './edit-car.html',
  styleUrl: './edit-car.scss'
})
export class EditCar implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);

  carId = '';
  loading = true;
  saving = false;

  car: Car = {
    _id: '',
    brand: '',
    model: '',
    year: 2024,
    pricePerDay: 0,
    location: '',
    imageUrl: '',
    description: '',
    status: 'available'
  };

  ngOnInit(): void {
    this.carId = this.route.snapshot.paramMap.get('id') || '';
    this.getCar();
  }

 getCar(): void {
  this.http.get<{ car: Car }>(
    `http://localhost:5000/api/cars/${this.carId}`
  ).subscribe({
    next: (response) => {
      this.car = response.car;
      this.loading = false;

      this.cdr.detectChanges();

      console.log('Car loaded:', this.car);
    },
    error: (error) => {
      console.error('Error loading car:', error);
      this.loading = false;

      this.cdr.detectChanges();
    }
  });
}

  updateCar(): void {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.saving = true;

    const updatedData = {
      brand: this.car.brand,
      model: this.car.model,
      year: Number(this.car.year),
      pricePerDay: Number(this.car.pricePerDay),
      location: this.car.location,
      description: this.car.description,
      status: this.car.status
    };

    this.http.put(
      `http://localhost:5000/api/cars/${this.carId}`,
      updatedData,
      { headers }
    ).subscribe({
      next: () => {
        alert('Car updated successfully!');
        this.saving = false;
        this.router.navigate(['/owner-dashboard']);
      },
      error: (error) => {
        console.error('Update car error:', error);
        alert(error.error?.message || 'Failed to update car.');
        this.saving = false;
      }
    });
  }
}

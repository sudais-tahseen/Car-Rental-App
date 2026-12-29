
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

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
  selector: 'app-booking',
  imports: [RouterLink, FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.scss'
})
export class Booking implements OnInit {

   car: Car | null = null;
  loading = true;

   pickupDate = '';
returnDate = '';
totalDays = 0;
totalPrice = 0;
successMessage = '';

  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  today = new Date().toISOString().split('T')[0];

 



 

  ngOnInit(): void {
    const carId = this.route.snapshot.queryParamMap.get('carId');

    if (!carId) {
      console.error('Car ID is missing');
      this.loading = false;
      return;
    }

    this.http.get<{ car: Car }>(
      `http://localhost:5000/api/cars/${carId}`
    ).subscribe({
      next: (response) => {
        this.car = response.car;
        this.loading = false;

        console.log('Selected booking car:', this.car);
      },
      error: (error) => {
        console.error('Error loading booking car:', error);
        this.loading = false;
      }
    });
  }

  calculateTotal(): void {
  if (!this.pickupDate || !this.returnDate || !this.car) {
    this.totalDays = 0;
    this.totalPrice = 0;
    return;
  }

  const pickup = new Date(this.pickupDate);
  const returning = new Date(this.returnDate);

  const difference = returning.getTime() - pickup.getTime();

  this.totalDays = Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );

  if (this.totalDays <= 0) {
    this.totalDays = 0;
    this.totalPrice = 0;
    return;
  }

  this.totalPrice = this.totalDays * this.car.pricePerDay;
}

 confirmBooking(): void {
  console.log('Confirm Booking button clicked');

  if (!this.pickupDate || !this.returnDate) {
    alert('Please select pickup and return dates.');
    return;
  }

  if (this.totalDays <= 0) {
    alert('Please select a valid return date.');
    return;
  }

  this.successMessage = 'Your booking details are ready for confirmation!';
}
}

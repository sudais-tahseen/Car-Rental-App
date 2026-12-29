
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './customer-dashboard.html',
  styleUrl: './customer-dashboard.scss'
})
export class CustomerDashboard {

  private authService = inject(AuthService);

  // Get logged-in customer's name
  userName: string =
    this.authService.getUser()?.fullName || 'Customer';

  // Demo dashboard statistics
  upcomingBookings = 2;
  activeRentals = 1;
  completedRentals = 8;

  // Demo upcoming bookings
  upcomingBookingsList = [
    {
      id: 1,
      brand: 'Toyota',
      model: 'Corolla',
      location: 'Islamabad',
      startDate: '10 Dec 2026',
      endDate: '12 Dec 2026',
      status: 'Confirmed',
      price: 10000,
      image: 'assets/cars/corolla.jpg'
    },
    {
      id: 2,
      brand: 'Honda',
      model: 'Civic',
      location: 'Lahore',
      startDate: '18 Dec 2026',
      endDate: '20 Dec 2026',
      status: 'Pending',
      price: 14000,
      image: 'assets/cars/civic.jpg'
    }
  ];

}

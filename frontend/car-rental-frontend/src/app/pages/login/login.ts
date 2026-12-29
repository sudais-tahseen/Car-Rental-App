import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';

  errorMessage = '';
  isLoading = false;

  login(): void {

    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.isLoading = true;

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({

      next: (response) => {

        console.log('LOGIN RESPONSE:', response);

        this.isLoading = false;

        // Save JWT token and user
        this.authService.saveSession(response);

        // Redirect according to role
        if (response.user.role === 'owner') {

          this.router.navigate(['/owner-dashboard']);

        } else if (response.user.role === 'admin') {

          this.router.navigate(['/admin-dashboard']);

        } else {

          this.router.navigate(['/customer-dashboard']);

        }
      },

      error: (error) => {

        console.error('LOGIN ERROR:', error);

        this.isLoading = false;

        this.errorMessage =
          error.error?.message ||
          'Login failed. Please try again.';
      }

    });
  }
}
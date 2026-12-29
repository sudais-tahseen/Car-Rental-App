import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/auth';


  // =========================
  // REGISTER
  // =========================

  register(user: {
    fullName: string;
    email: string;
    phone: string;
    cnic: string;
    password: string;
  }): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/register`,
      user
    );
  }


  // =========================
  // LOGIN
  // =========================

  login(credentials: {
    email: string;
    password: string;
  }): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/login`,
      credentials
    );
  }


  // =========================
  // SAVE LOGIN SESSION
  // =========================

  saveSession(response: any): void {

    localStorage.setItem(
      'token',
      response.token
    );

    localStorage.setItem(
      'user',
      JSON.stringify(response.user)
    );
  }


  // =========================
  // GET TOKEN
  // =========================

  getToken(): string | null {

    return localStorage.getItem('token');
  }


  // =========================
  // GET USER
  // =========================

  getUser(): any {

    const user = localStorage.getItem('user');

    return user ? JSON.parse(user) : null;
  }


  // =========================
  // LOGOUT
  // =========================

  logout(): void {

    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}
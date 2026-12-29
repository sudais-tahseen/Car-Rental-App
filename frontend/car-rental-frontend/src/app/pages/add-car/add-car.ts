
import { Component, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-add-car',
  imports: [],
  templateUrl: './add-car.html',
  styleUrl: './add-car.scss',
})
export class AddCar {

  private http = inject(HttpClient);
  private authService = inject(AuthService);

  selectedImage: File | null = null;
  imagePreview: string | null = null;

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedImage = input.files[0];

      this.imagePreview = URL.createObjectURL(
        this.selectedImage
      );
    }
  }

  addCar(form: HTMLFormElement) {

    const formData = new FormData(form);

    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }

    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.post(
      'http://localhost:5000/api/cars',
      formData,
      { headers }
    ).subscribe({
      next: (response) => {
        alert('Car added successfully!');
        console.log(response);
      },
      error: (error) => {
        console.error(error);
        alert(error.error?.message || 'Failed to add car.');
      }
    });
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true, // Ensure this component is standalone
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  imports: [CommonModule, FormsModule, RouterLink] // Add necessary imports
})
export class SignupComponent {
  // Form properties
  fullName = '';
  email = '';
  password = '';
  form:any;
  // UI state
  showPassword = false;
  isLoading = false;

  constructor(private http:HttpClient) {}

  /**
   * Toggles password visibility in the input field
   */
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  /**
   * Handles form submission
   */
  onSubmit(): void {
    this.isLoading = true;
    
    console.log('Submitting form with data:', {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      
    });
this.form={
      fullName: this.fullName,
      email: this.email,
      password: this.password,
    };

    this.http.post('http://192.168.65.254:3000/events', this.form).subscribe({
      next: (response) => { },
      error: (error) => {
        console.error('Error during signup:', error);
        this.isLoading = false;
      }
      
  });
      
    // Simulate an API call
    setTimeout(() => {
      this.isLoading = false;
      console.log('Signup successful!');
      // Here you would typically navigate to another page
      // e.g., this.router.navigate(['/dashboard']);
    }, 2000);
  }
}

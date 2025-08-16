import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  encapsulation: ViewEncapsulation.None
})
export class LoginComponent {
  // Form properties
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;
  isLoading: boolean = false;

  constructor() {}

  /**
   * Handles form submission
   * Add your authentication logic here
   */
  onSubmit(): void {
    if (this.isFormValid()) {
      this.isLoading = true;
      
      // Simulate API call - replace with your actual authentication service
      console.log('Login attempt:', {
        email: this.email,
        password: this.password,
        rememberMe: this.rememberMe
      });

      // Simulate loading delay
      setTimeout(() => {
        this.isLoading = false;
        // Handle success/error responses here
        // Example:
        // this.router.navigate(['/dashboard']);
        // or show error message
        console.log('Login completed');
      }, 2000);
    }
  }

  /**
   * Toggles password visibility
   */
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  /**
   * Validates form data
   * @returns boolean indicating if form is valid
   */
  private isFormValid(): boolean {
    return this.isValidEmail(this.email) && 
           this.password.length >= 6;
  }

  /**
   * Email validation helper
   * @param email - email string to validate
   * @returns boolean indicating if email is valid
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Handles forgot password click
   * Add your forgot password logic here
   */
  onForgotPassword(): void {
    console.log('Forgot password clicked');
    // Example: this.router.navigate(['/forgot-password']);
  }

  /**
   * Handles sign up click
   * Add your navigation to sign up page here
   */
  onSignUp(): void {
    console.log('Sign up clicked');
    // Example: this.router.navigate(['/signup']);
  }

  /**
   * Handles social login (if needed in the future)
   * @param provider - social provider name
   */
  onSocialLogin(provider: string): void {
    console.log(`${provider} login clicked`);
    // Add social authentication logic here
  }

  /**
   * Clear form data
   */
  clearForm(): void {
    this.email = '';
    this.password = '';
    this.rememberMe = false;
    this.showPassword = false;
  }

  /**
   * Handle enter key press for better UX
   * @param event - keyboard event
   */
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.isFormValid()) {
      this.onSubmit();
    }
  }
}
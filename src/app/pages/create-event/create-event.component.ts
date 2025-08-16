import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule // Import for reactive forms
  ],
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.css']
})
export class CreateEventComponent implements OnInit {
  eventForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.eventForm = this.fb.group({
      // Event Details
      eventName: ['', Validators.required],
      eventDescription: ['', Validators.required],
      eventCategory: ['', Validators.required],
      organizerName: ['', Validators.required],
      organizerContact: ['', [Validators.required, Validators.email]],

      // Date & Time
      startDate: ['', Validators.required],
      startTime: ['', Validators.required],
      endDate: ['', Validators.required],
      endTime: ['', Validators.required],

      // Location
      venueName: ['', Validators.required],
      venueAddress: ['', Validators.required],
      googleMapsLink: [''],

      // Registration Settings
      registrationLimit: [100, [Validators.required, Validators.min(1)]],
      registrationDeadline: ['', Validators.required],
      enableQRCode: [true],

      // Ticketing
      isTicketed: [false],
      ticketType: [''],
      ticketPrice: [0],
      maxTicketsPerUser: [1],
      
      // Media
      bannerImage: [null],
      additionalImages: [null]
    });
  }

  // Helper getter for easy access to form controls in the template
  get f() { return this.eventForm.controls; }

  onSubmit(isDraft: boolean = false): void {
    this.submitted = true;

    if (this.eventForm.invalid) {
      console.log('Form is invalid');
      // Mark all fields as touched to display validation errors
      this.eventForm.markAllAsTouched();
      return;
    }

    if (isDraft) {
      console.log('Saving as draft:', this.eventForm.value);
      // Add logic to save the form data as a draft
    } else {
      console.log('Publishing event:', this.eventForm.value);
      // Add logic to publish the event
    }
  }
}

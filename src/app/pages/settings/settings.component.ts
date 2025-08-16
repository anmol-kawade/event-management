import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {

  // --- STATE MANAGEMENT ---
  activeSection: string = 'eventDefaults';

  // --- MOCK DATA (Event-Related) ---
  eventDefaults = {
    defaultCapacity: 100,
    defaultTicketPrice: 0,
    defaultCurrency: 'INR'
  };

  registrationSettings = {
    enableCustomQuestions: true,
    collectPhoneNumber: false,
    sendConfirmationEmail: true
  };

  emailTemplates = {
    // FIX: Removed placeholder from the default value to prevent template errors
    confirmationSubject: 'Your registration is confirmed!',
    confirmationBody: 'Hi {attendeeName},\n\nThank you for registering for {eventName}.\n\nWe look forward to seeing you there!',
    // FIX: Removed placeholder from the default value
    reminderSubject: 'Reminder for your event',
    reminderBody: 'Hi {attendeeName},\n\nThis is a reminder that {eventName} is happening soon.'
  };

  constructor() { }

  ngOnInit(): void {
  }

  // --- UI ACTIONS ---
  setActiveSection(section: string): void {
    this.activeSection = section;
  }

  // --- FORM SUBMISSION HANDLERS ---
  saveEventDefaults(): void {
    console.log('Saving Event Defaults:', this.eventDefaults);
  }

  saveRegistrationSettings(): void {
    console.log('Saving Registration Settings:', this.registrationSettings);
  }

  saveEmailTemplates(): void {
    console.log('Saving Email Templates:', this.emailTemplates);
  }
}

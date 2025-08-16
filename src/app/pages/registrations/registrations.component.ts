import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-registrations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrations.component.html',
  styleUrls: ['./registrations.component.css']
})
export class RegistrationsComponent implements OnInit {

  // --- STATE MANAGEMENT ---
  selectedEvent: any = null; // Holds the event object when selected
  searchTerm: string = '';
  sortOption: string = 'date';

  // --- DATA ---
  // In a real app, this would come from a service
  allEvents = [
    { id: 1, name: 'Annual Tech Summit 2025', date: new Date('2025-09-15T09:00:00'), status: 'Upcoming' },
    { id: 2, name: 'Marketing Strategy Workshop', date: new Date('2025-10-22T14:00:00'), status: 'Upcoming' },
    { id: 3, name: 'Community Meetup Live', date: new Date(), status: 'Ongoing' },
    { id: 4, name: 'Summer Code Fest', date: new Date('2025-07-20T10:00:00'), status: 'Completed' }
  ];

  allRegistrations = [
    { id: 1, eventId: 1, name: 'Alice Johnson', email: 'alice.j@example.com', ticketType: 'General Admission', registrationDate: new Date('2025-08-10T10:00:00'), status: 'Checked In' },
    { id: 2, eventId: 1, name: 'Bob Williams', email: 'bob.w@example.com', ticketType: 'VIP', registrationDate: new Date('2025-08-09T11:30:00'), status: 'Checked In' },
    { id: 3, eventId: 2, name: 'Charlie Brown', email: 'charlie.b@example.com', ticketType: 'Early Bird', registrationDate: new Date('2025-08-12T14:00:00'), status: 'Pending' },
    { id: 4, eventId: 3, name: 'Diana Prince', email: 'diana.p@example.com', ticketType: 'General Admission', registrationDate: new Date('2025-08-11T09:00:00'), status: 'Pending' },
    { id: 5, eventId: 1, name: 'Ethan Hunt', email: 'ethan.h@example.com', ticketType: 'General Admission', registrationDate: new Date('2025-08-12T18:00:00'), status: 'Pending' },
    { id: 6, eventId: 4, name: 'Fiona Glenanne', email: 'fiona.g@example.com', ticketType: 'Student', registrationDate: new Date('2025-07-15T12:00:00'), status: 'Cancelled' },
  ];

  // Array to hold filtered and sorted data for display
  filteredRegistrations: any[] = [];

  constructor() { }

  ngOnInit(): void {}

  // --- UI ACTIONS ---
  selectEvent(event: any): void {
    this.selectedEvent = event;
    this.filterAndSort(); // Initial filter and sort for the selected event
  }

  goBackToEvents(): void {
    this.selectedEvent = null;
    this.searchTerm = ''; // Reset search term
  }

  // --- DATA MANIPULATION ---
  filterAndSort(): void {
    if (!this.selectedEvent) return;

    // 1. Filter by selected event
    let registrationsForEvent = this.allRegistrations.filter(
      reg => reg.eventId === this.selectedEvent.id
    );

    // 2. Filter by search term
    const term = this.searchTerm.toLowerCase();
    if (term) {
      registrationsForEvent = registrationsForEvent.filter(reg => 
        reg.name.toLowerCase().includes(term) ||
        reg.email.toLowerCase().includes(term)
      );
    }

    // 3. Sort the results
    const sortFn = (a: any, b: any) => {
      if (this.sortOption === 'name') {
        return a.name.localeCompare(b.name);
      }
      return b.registrationDate.getTime() - a.registrationDate.getTime();
    };
    
    this.filteredRegistrations = registrationsForEvent.sort(sortFn);
  }

  getRegistrationCount(eventId: number): number {
    return this.allRegistrations.filter(reg => reg.eventId === eventId).length;
  }

  exportToCSV(): void {
    // CSV export logic remains the same...
    const headers = ['ID', 'Name', 'Email', 'Event', 'Ticket Type', 'Registration Date', 'Status'];
    const rows = this.filteredRegistrations.map(reg => 
      [reg.id, reg.name, reg.email, this.selectedEvent.name, reg.ticketType, reg.registrationDate.toISOString(), reg.status].join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${this.selectedEvent.name}-registrations.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

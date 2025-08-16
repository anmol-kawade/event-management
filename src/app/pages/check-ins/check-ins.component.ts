import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-check-ins',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './check-ins.component.html',
  styleUrls: ['./check-ins.component.css']
})
export class CheckInsComponent implements OnInit, OnDestroy {

  // --- STATE MANAGEMENT ---
  selectedEvent: any = null;
  currentTime: Date = new Date();
  private timerId: any;
  searchTerm: string = '';
  lastCheckIn: any = null;

  // --- DATA ---
  allEvents = [
    { id: 1, name: 'Annual Tech Summit 2025', date: new Date('2025-09-15T09:00:00'), status: 'Upcoming' },
    { id: 3, name: 'Community Meetup Live', date: new Date(), status: 'Ongoing' },
  ];

  allAttendees = [
    { id: 101, eventId: 3, name: 'Diana Prince', email: 'diana.p@example.com', status: 'Pending', qrCode: 'EVENTLY-101' },
    { id: 102, eventId: 3, name: 'Clark Kent', email: 'clark.k@example.com', status: 'Pending', qrCode: 'EVENTLY-102' },
    { id: 103, eventId: 3, name: 'Bruce Wayne', email: 'bruce.w@example.com', status: 'Checked In', qrCode: 'EVENTLY-103' },
    { id: 104, eventId: 1, name: 'Barry Allen', email: 'barry.a@example.com', status: 'Pending', qrCode: 'EVENTLY-104' },
    { id: 105, eventId: 1, name: 'Hal Jordan', email: 'hal.j@example.com', status: 'Pending', qrCode: 'EVENTLY-105' },
  ];

  filteredAttendees: any[] = [];
  
  constructor() { }

  ngOnInit(): void {
    this.timerId = setInterval(() => { this.currentTime = new Date(); }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId) { clearInterval(this.timerId); }
  }

  // --- STATISTICS GETTERS ---
  get checkedInCount(): number {
    return this.filteredAttendees.filter(a => a.status === 'Checked In').length;
  }

  get totalAttendeeCount(): number {
    return this.filteredAttendees.length;
  }
  
  // --- UI ACTIONS ---
  selectEvent(event: any): void {
    this.selectedEvent = event;
    this.filterAttendees();
  }

  goBackToEvents(): void {
    this.selectedEvent = null;
    this.searchTerm = '';
    this.lastCheckIn = null;
  }

  filterAttendees(): void {
    if (!this.selectedEvent) return;
    const term = this.searchTerm.toLowerCase();
    const attendeesForEvent = this.allAttendees.filter(a => a.eventId === this.selectedEvent.id);
    
    this.filteredAttendees = attendeesForEvent.filter(attendee => 
      attendee.name.toLowerCase().includes(term) ||
      attendee.email.toLowerCase().includes(term)
    );
  }

  checkIn(attendeeId: number): void {
    const attendee = this.allAttendees.find(a => a.id === attendeeId);
    if (attendee && attendee.status === 'Pending') {
      attendee.status = 'Checked In';
      this.lastCheckIn = { ...attendee, time: new Date() };
      this.filterAttendees(); // Refresh the list
    }
  }

  simulateQrScan(): void {
    const pendingAttendee = this.filteredAttendees.find(a => a.status === 'Pending');
    if (pendingAttendee) {
      this.checkIn(pendingAttendee.id);
    } else {
      this.lastCheckIn = { name: 'No Pending Attendees', status: 'Error', time: new Date() };
    }
  }
}

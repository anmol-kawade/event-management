import { Component, OnInit } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgClass, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  // KPI Stats Data
  kpiStats = {
    upcomingEvents: 5,
    registrationsToday: 32,
    totalRegistrations: '1,280',
    checkInsOngoing: 0
  };

  // Upcoming Events Data
  upcomingEvents = [
    { name: 'Annual Tech Summit 2025', dateTime: new Date('2025-09-15T09:00:00'), registrations: 120, capacity: 200, status: 'Upcoming' },
    { name: 'Marketing Strategy Workshop', dateTime: new Date('2025-09-22T14:00:00'), registrations: 45, capacity: 50, status: 'Upcoming' },
    { name: 'Community Meetup', dateTime: new Date('2025-10-01T18:30:00'), registrations: 88, capacity: 100, status: 'Upcoming' },
    { name: 'Product Launch Gala', dateTime: new Date('2025-10-10T19:00:00'), registrations: 150, capacity: 150, status: 'Upcoming' },
  ];

  // Recent Registrations Data
  recentRegistrations = [
    { name: 'Alice Johnson', event: 'Tech Summit 2025', status: 'Confirmed' },
    { name: 'Bob Williams', event: 'Tech Summit 2025', status: 'Confirmed' },
    { name: 'Charlie Brown', event: 'Marketing Workshop', status: 'Confirmed' },
    { name: 'Diana Prince', event: 'Community Meetup', status: 'Confirmed' }
  ];

  // Mock Data for Registration Trends Chart
  registrationTrends = [
    { day: 'Mon', registrations: 15 },
    { day: 'Tue', registrations: 25 },
    { day: 'Wed', registrations: 22 },
    { day: 'Thu', registrations: 38 },
    { day: 'Fri', registrations: 45 },
    { day: 'Sat', registrations: 30 },
    { day: 'Sun', registrations: 18 }
  ];
  maxRegistrations: number = 0;

  constructor() { }

  ngOnInit(): void {
    // Calculate the max value from the trends data to scale the chart bars
    this.maxRegistrations = Math.max(...this.registrationTrends.map(trend => trend.registrations)) * 1.1;
  }
}

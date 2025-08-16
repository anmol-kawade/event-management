import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Import FormsModule for ngModel

@Component({
  selector: 'app-manage-events',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule], // Add FormsModule here
  templateUrl: './manage-events.component.html',
  styleUrls: ['./manage-events.component.css']
})
export class ManageEventsComponent implements OnInit {

  // View state
  currentView: 'list' | 'calendar' = 'list';
  
  // Search and Filter state
  searchTerm: string = '';
  sortOption: string = 'date';

  // Original data arrays
  upcomingEvents = [
    { id: 1, name: 'Annual Tech Summit 2025', registrations: 120, capacity: 200, date: new Date('2025-09-15T09:00:00'), location: 'Grand Convention Center', status: 'Upcoming' },
    { id: 2, name: 'Marketing Strategy Workshop', registrations: 45, capacity: 50, date: new Date('2025-10-22T14:00:00'), location: 'Innovate Hub', status: 'Upcoming' }
  ];
  ongoingEvents = [
    { id: 3, name: 'Community Meetup Live', registrations: 88, capacity: 100, date: new Date(), location: 'Downtown Cafe', status: 'Ongoing' }
  ];
  pastEvents = [
    { id: 4, name: 'Summer Code Fest', registrations: 198, capacity: 200, date: new Date('2025-07-20T10:00:00'), location: 'Tech Park Auditorium', status: 'Completed' },
    { id: 5, name: 'Design Thinking Intro', registrations: 75, capacity: 75, date: new Date('2025-06-11T11:00:00'), location: 'Creative Campus', status: 'Completed' }
  ];

  // Arrays to hold filtered and sorted data for display
  filteredUpcomingEvents = [...this.upcomingEvents];
  filteredOngoingEvents = [...this.ongoingEvents];
  filteredPastEvents = [...this.pastEvents];

  constructor() { }

  ngOnInit(): void {
    this.sortEvents(); // Perform initial sort
  }

  // --- UI Methods ---
  setView(view: 'list' | 'calendar'): void {
    this.currentView = view;
  }

  // --- Data Manipulation Methods ---
  filterEvents(): void {
    const term = this.searchTerm.toLowerCase();
    
    this.filteredUpcomingEvents = this.upcomingEvents.filter(event => event.name.toLowerCase().includes(term));
    this.filteredOngoingEvents = this.ongoingEvents.filter(event => event.name.toLowerCase().includes(term));
    this.filteredPastEvents = this.pastEvents.filter(event => event.name.toLowerCase().includes(term));
    
    this.sortEvents(); // Re-sort after filtering
  }

  sortEvents(): void {
    const sortFn = (a: any, b: any) => {
      if (this.sortOption === 'name') {
        return a.name.localeCompare(b.name);
      }
      // Default to sorting by date (most recent first)
      return b.date.getTime() - a.date.getTime();
    };

    this.filteredUpcomingEvents.sort(sortFn);
    this.filteredOngoingEvents.sort(sortFn);
    this.filteredPastEvents.sort(sortFn);
  }
}

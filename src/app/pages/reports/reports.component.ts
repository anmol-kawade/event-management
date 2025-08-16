import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {

  // --- STATE MANAGEMENT ---
  selectedEvent: any = null;
  reportData: any = null;

  // --- MOCK DATA ---
  allEvents = [
    { id: 1, name: 'Annual Tech Summit 2025', date: new Date('2025-09-15T09:00:00'), status: 'Completed' },
    { id: 3, name: 'Community Meetup Live', date: new Date('2025-08-01T18:00:00'), status: 'Completed' },
    { id: 4, name: 'Summer Code Fest', date: new Date('2025-07-20T10:00:00'), status: 'Completed' }
  ];

  // More detailed registration data for report generation
  allRegistrations = [
    // Event 1: Annual Tech Summit (Prices in INR)
    { eventId: 1, name: 'Alice Johnson', ticketType: 'VIP', price: 15000, status: 'Checked In', demographic: 'Corporate' },
    { eventId: 1, name: 'Bob Williams', ticketType: 'General Admission', price: 7500, status: 'Checked In', demographic: 'Student' },
    { eventId: 1, name: 'Ethan Hunt', ticketType: 'General Admission', price: 7500, status: 'Pending', demographic: 'Developer' },
    { eventId: 1, name: 'Grace Lee', ticketType: 'VIP', price: 15000, status: 'Checked In', demographic: 'Corporate' },
    
    // Event 3: Community Meetup
    { eventId: 3, name: 'Diana Prince', ticketType: 'Free', price: 0, status: 'Checked In', demographic: 'Hobbyist' },
    { eventId: 3, name: 'Clark Kent', ticketType: 'Free', price: 0, status: 'Checked In', demographic: 'Developer' },

    // Event 4: Summer Code Fest (Prices in INR)
    { eventId: 4, name: 'Fiona Glenanne', ticketType: 'Student', price: 2000, status: 'Checked In', demographic: 'Student' },
    { eventId: 4, name: 'Sam Axe', ticketType: 'General Admission', price: 4000, status: 'Checked In', demographic: 'Developer' },
    { eventId: 4, name: 'Michael Westen', ticketType: 'General Admission', price: 4000, status: 'Cancelled', demographic: 'Developer' },
  ];

  constructor() { }

  ngOnInit(): void {}

  // --- UI ACTIONS ---
  selectEvent(event: any): void {
    this.selectedEvent = event;
    this.generateReport(event.id);
  }

  goBackToEvents(): void {
    this.selectedEvent = null;
    this.reportData = null;
  }

  // --- DATA PROCESSING ---
  generateReport(eventId: number): void {
    const relevantRegistrations = this.allRegistrations.filter(r => r.eventId === eventId && r.status !== 'Cancelled');
    const checkedInRegistrations = relevantRegistrations.filter(r => r.status === 'Checked In');

    const totalRegistrations = relevantRegistrations.length;
    const checkedInCount = checkedInRegistrations.length;
    const attendancePercentage = totalRegistrations > 0 ? (checkedInCount / totalRegistrations) * 100 : 0;
    const totalRevenue = relevantRegistrations.reduce((sum, reg) => sum + reg.price, 0);

    const ticketSales = relevantRegistrations.reduce((acc, reg) => {
      acc[reg.ticketType] = (acc[reg.ticketType] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });

    const demographics = relevantRegistrations.reduce((acc, reg) => {
      acc[reg.demographic] = (acc[reg.demographic] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });

    this.reportData = {
      totalRegistrations,
      checkedInCount,
      attendancePercentage,
      totalRevenue,
      ticketSales: Object.entries(ticketSales).map(([type, count]) => ({ type, count })),
      demographics: Object.entries(demographics).map(([group, count]) => ({ group, count })),
    };
  }
  
  exportReport(): void {
    let reportContent = `Event Report for: ${this.selectedEvent.name}\n\n`;
    reportContent += `Total Registrations: ${this.reportData.totalRegistrations}\n`;
    reportContent += `Total Revenue: INR ${this.reportData.totalRevenue.toFixed(2)}\n`;
    reportContent += `Attendance: ${this.reportData.attendancePercentage.toFixed(1)}%\n\n`;
    reportContent += `Ticket Sales:\n`;
    this.reportData.ticketSales.forEach((sale: any) => {
      reportContent += `- ${sale.type}: ${sale.count}\n`;
    });

    const encodedUri = encodeURI(`data:text/plain;charset=utf-8,${reportContent}`);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${this.selectedEvent.name}-report.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

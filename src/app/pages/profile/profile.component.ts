import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  // --- MOCK USER DATA ---
  // In a real app, this would come from an authentication service
  userProfile = {
    name: 'Anmol Kawade',
    email: 'anmol.k@evently.com',
    role: 'Event Manager',
    bio: 'Passionate about creating memorable and seamless event experiences. Specializing in tech conferences and community meetups.',
    avatarUrl: 'https://robohash.org/anmolkawade', // Placeholder avatar
    socials: {
      twitter: 'https://twitter.com/evently',
      linkedin: 'https://linkedin.com/company/evently'
    }
  };

  // Mock recent activity data
  recentActivity = [
    { action: 'You created a new event:', details: 'Annual Tech Summit 2025', time: '2 hours ago', icon: 'fa-plus-circle' },
    { action: 'A new user registered for your event:', details: 'Alice Johnson for "Community Meetup Live"', time: 'Yesterday', icon: 'fa-user-check' },
    { action: 'You updated the event details for:', details: 'Marketing Strategy Workshop', time: '3 days ago', icon: 'fa-pencil-alt' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  onAvatarChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.userProfile.avatarUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  saveProfile(): void {
    // Logic to save the updated userProfile object to a backend service
    console.log('Saving profile...', this.userProfile);
    // Here you would typically show a success toast notification
  }
}

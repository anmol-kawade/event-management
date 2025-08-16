// layout.component.ts
import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
  standalone: true,
  imports: [RouterModule]
})
export class LayoutComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  // Sidebar state
  sidebarCollapsed = false;
  showMobileNav = false;
  
  // User information (would typically come from a service)
  currentUser = {
    name: 'John Doe',
    avatar: null
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialize component
    this.checkScreenSize();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Toggle sidebar collapsed state
   */
  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    
    // Store sidebar state in localStorage
    localStorage.setItem('sidebarCollapsed', JSON.stringify(this.sidebarCollapsed));
  }

  /**
   * Toggle mobile navigation
   */
  toggleMobileNav(): void {
    this.showMobileNav = !this.showMobileNav;
  }

  /**
   * Handle user logout
   */
  logout(): void {
    // Clear any stored authentication tokens
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    
    // Navigate to login page
    this.router.navigate(['/login']);
    
    // You might also want to clear user data from a service here
    // this.authService.logout();
  }

  /**
   * Listen for window resize events
   */
  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkScreenSize();
  }

  /**
   * Check screen size and adjust sidebar accordingly
   */
  private checkScreenSize(): void {
    const screenWidth = window.innerWidth;
    
    // On mobile devices, collapse sidebar by default
    if (screenWidth < 768) {
      this.sidebarCollapsed = false; // Don't auto-collapse on mobile
      this.showMobileNav = false; // Close mobile nav
    } else {
      // Restore sidebar state from localStorage on desktop
      const storedState = localStorage.getItem('sidebarCollapsed');
      if (storedState !== null) {
        this.sidebarCollapsed = JSON.parse(storedState);
      }
    }
  }

  /**
   * Close mobile navigation when clicking outside
   */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    const navbar = document.querySelector('.navbar');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    // Close mobile nav if clicking outside navbar
    if (this.showMobileNav && navbar && !navbar.contains(target) && !navbarToggler?.contains(target)) {
      this.showMobileNav = false;
    }
  }

  /**
   * Handle keyboard navigation for accessibility
   */
  @HostListener('keydown.escape')
  onEscapeKey(): void {
    if (this.showMobileNav) {
      this.showMobileNav = false;
    }
  }

  /**
   * Navigation helper methods
   */
  navigateTo(route: string): void {
    this.router.navigate([route]);
    
    // Close mobile nav after navigation
    if (this.showMobileNav) {
      this.showMobileNav = false;
    }
  }

  /**
   * Check if current route is active
   */
  isRouteActive(route: string): boolean {
    return this.router.url === route;
  }

  /**
   * Get user display name
   */
  getUserDisplayName(): string {
    return this.currentUser?.name || 'User';
  }

  /**
   * Get user initials for avatar fallback
   */
  getUserInitials(): string {
    const name = this.currentUser?.name || 'U';
    const initials = name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase();
    return initials.substring(0, 2);
  }
}
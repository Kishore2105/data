import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from './services/auth.service';
import { User } from './models/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'TaskFlow Pro';
  currentUser: User | null = null;
  showNavigation = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showNavigation = event.url !== '/login';
      }
    });
  }

  ngOnInit(): void {
    // Check if user is already logged in
    if (this.currentUser) {
      this.router.navigate(['/dashboard']);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
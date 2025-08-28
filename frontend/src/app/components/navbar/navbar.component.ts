import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  email: string | null = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.getEmail();
  }

  getEmail() {
    const storedEmail = localStorage.getItem('email');
    this.email = storedEmail ? storedEmail : 'Guest'; // ✅ Show "Guest" if email is null
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    this.router.navigate(['/']);
  }
}

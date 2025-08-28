import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-index',
  standalone: false,
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})

export class IndexComponent {
  signupData = { username: '', email: '', password: '' };
  loginData = { email: '', password: '' };
  showSignup = false;
  showLogin = false;

  constructor(private http: HttpClient, private router: Router) {}

  showSignupForm() {
    this.showSignup = true;
    this.showLogin = false;
  }

  showLoginForm() {
    this.showLogin = true;
    this.showSignup = false;
  }

  // ✅ Store email & username after signup
  signup(event: Event) {
    event.preventDefault();
    this.http.post('http://localhost:5000/user/signup', this.signupData).subscribe(
      (response: any) => {
        alert('Signup successful! Please login.');
        localStorage.setItem('email', this.signupData.email);
        localStorage.setItem('username', this.signupData.username);
        this.showSignup = false;
        this.showLogin = true;
      },
      (error) => {
        alert('Signup failed! See console for details.');
        console.error(error);
      }
    );
  }

  // ✅ Store email & username after login
  login(event: Event) {
    event.preventDefault();
    this.http.post('http://localhost:5000/user/login', this.loginData).subscribe(
      (response: any) => {
        alert('Login successful!');
        localStorage.setItem('token', response.token);
        localStorage.setItem('email', response.email);
        if (response.username) {
          localStorage.setItem('username', response.username); // ✅ Ensure backend sends username
        }
        this.router.navigate(['/user']);
      },
      (error) => {
        alert('Login failed! See console for details.');
        console.error(error);
      }
    );
  }  
}

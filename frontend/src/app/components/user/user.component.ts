import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  loggedInUser: any = null; // ✅ Store logged-in user’s public data
  searchedUser: any = null; // ✅ Store searched user's public data
  searchError: string = ''; // ✅ Store error message

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchLoggedInUser();
  }

  // ✅ Fetch logged-in user's public data
  fetchLoggedInUser(): void {
    const email = localStorage.getItem('email');
    if (email) {
      this.http.get<any>(`http://localhost:5000/profile/${email}`)
        .subscribe(data => {
          this.loggedInUser = data;
        }, error => {
          console.error('Error fetching logged-in user data:', error);
        });
    }
  }

  // ✅ Search for another user by email
  searchUserByEmail(email: string): void {
    this.searchError = '';
    this.searchedUser = null;
  
    if (!email) {
      this.searchError = 'Please enter an email.';
      return;
    }
  
    this.http.get<any>(`http://localhost:5000/profile/${email}`)
      .subscribe(data => {
        console.log('Response from server:', data); 
        if (data && data.email) {
          // Only extract public fields
          this.searchedUser = {
            fullName: data.fullName,
            email: data.email,
            gender: data.gender,
            profession: data.profession,
            jobDescription: data.jobDescription
          };
        } else {
          this.searchError = 'User not found.';
        }
      }, error => {
        console.error('Search error:', error); 
        this.searchError = 'User not found.';
      });  
  }
}

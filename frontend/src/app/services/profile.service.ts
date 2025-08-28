import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private baseUrl = 'http://localhost:5000/profile';

  constructor(private http: HttpClient) {}

  // Fetch User Profile
  getUserProfile(email: string) {
    return this.http.get(`${this.baseUrl}/${email}`);
  }  

  // Update Profile
  updateUserProfile(email: string, profileData: any) {
    return this.http.put(`${this.baseUrl}/update`, { email, ...profileData });
  }
}

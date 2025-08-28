import { Component, OnInit } from '@angular/core';
import { ProfileService } from '../../services/profile.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userProfile: any = {};
  isEditing: boolean = false;
  userEmail: string | null = '';

  constructor(private profileService: ProfileService, private http: HttpClient) {}

  ngOnInit() {
    this.userEmail = localStorage.getItem('email');
    if (this.userEmail) {
      this.getProfile();
    }
  }

  // ✅ Fetch User Profile
  getProfile() {
    this.profileService.getUserProfile(this.userEmail!).subscribe(
      (profile: any) => {
        this.userProfile = profile || {};
      },
      (error) => {
        console.error('Error fetching profile:', error);
      }
    );
  }

  // ✅ Toggle Edit Mode
  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  // ✅ Update User Profile
  updateProfile() {
    if (!this.userEmail) {
      console.error('User email not found');
      return;
    }
    this.profileService.updateUserProfile(this.userEmail, this.userProfile).subscribe(
      (response: any) => {
        alert('Profile updated successfully!');
        this.isEditing = false;
        this.getProfile(); // Refresh profile data
      },
      (error) => {
        console.error('Error updating profile:', error);
      }
    );
  }
}

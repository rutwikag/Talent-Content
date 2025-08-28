import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = 'http://localhost:5000/user';

  constructor(private http: HttpClient) {}

  getPublicUsers() {
    return this.http.get(`${this.baseUrl}/search`);
  }

  getProfile(token: string) {
    return this.http.get(`${this.baseUrl}/profile`, {
      headers: { Authorization: token }
    });
  }

  updateProfile(token: string, data: any) {
    return this.http.put(`${this.baseUrl}/profile`, data, {
      headers: { Authorization: token }
    });
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'https://643d-49-36-41-58.ngrok-free.app/api/v1/admin';

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(`${this.baseUrl}/userLogin`, data);
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/registerUser`, data);
  }
}

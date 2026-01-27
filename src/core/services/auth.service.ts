import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:5000/api/auth';
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http
      .post<any>(`${this.api}/login`, { email, password })
      .pipe(
        tap((res) =>
          localStorage.setItem(
            'token',
            'adf5bcb3dad4c34487e79043d19337daff98a8f65e431159afea699aa97eec9900a5b3fac15ee45743b26e87e70ec46b4645f7f1d5de7e795ebd4c1aeb8477eb'
          )
        )
      );

    //   .pipe(tap((res) => localStorage.setItem('token', res.token)));
  }
  register(data: any) {
    return this.http.post(`${this.api}/register`, data);
  }

  getToken() {
    return localStorage.getItem('token');
  }
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

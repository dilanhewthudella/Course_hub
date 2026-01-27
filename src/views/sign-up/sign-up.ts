import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sign-up',
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss',
})
export class SignUp {
  name = '';
  email = '';
  password = '';
  error = '';

  constructor(private _auth: AuthService, private router: Router) {}

  register() {
    let newUserData = {
      username: this.name,
      email: this.email,
      password: this.password,
    };
    this._auth.register(newUserData).subscribe({
      next: (res) => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Registration error:', err);
        this.error = 'An error occurred during registration. Please try again.';
      },
    });
  }
}

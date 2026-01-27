import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoginData } from '../../core/models/userData.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  userData: LoginData = {
    email: '',
    password: '',
  };

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  login() {
    if (!this.userData.email || !this.userData.password) {
      alert('Please enter both email and password.');
      return;
    }

    this.auth.login(this.userData.email, this.userData.password).subscribe({
      next: (res) => {
        console.log('Login response:', res);
        if (this.userData.email == res.user.email) {
          this.router.navigate(['/dashboard']);
        } else {
          alert('Login failed: ' + res.message);
        }
      },
      error: () => alert('Server error. Please try again.'),
    });
  }
}

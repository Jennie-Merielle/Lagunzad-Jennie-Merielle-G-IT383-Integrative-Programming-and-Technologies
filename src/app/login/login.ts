import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})

export class Login {

  username = '';
  password = '';
  loginError = '';

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  onLogin(form: any) {
  if (form.invalid) return;

  const user = this.auth.login(this.username, this.password);

  if (!user) {
    this.loginError = 'Invalid username or password';
    return;
  }

  localStorage.setItem('currentUser', JSON.stringify(user));
  localStorage.setItem('role', user.role);

  // ✅ redirect properly
  if (user.role === 'Admin') {
    this.router.navigate(['/admin-dashboard']);
  } else {
    this.router.navigate([
  user.role === 'Admin' ? '/admin-dashboard' : '/user-dashboard'
]);
  }
}
}
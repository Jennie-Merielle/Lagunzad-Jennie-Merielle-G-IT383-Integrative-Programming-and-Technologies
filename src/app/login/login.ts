import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username = '';
  password = '';

  glowX = 0;
  glowY = 0;

  constructor(private router: Router) {}

  moveGlow(event: MouseEvent) {
    this.glowX = event.clientX;
    this.glowY = event.clientY;
  }

  onLogin(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    localStorage.setItem('username', this.username);
    this.router.navigate(['/admin-user']);
  }
}
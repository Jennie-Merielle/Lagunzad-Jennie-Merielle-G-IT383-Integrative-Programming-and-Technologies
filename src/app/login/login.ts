import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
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

  onLogin() {
    localStorage.setItem('username', this.username);
    this.router.navigate(['/admin-user']);
  }
}
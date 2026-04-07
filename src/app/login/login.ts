import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  username = '';
  password = '';

  glowX = 0;
  glowY = 0;

  moveGlow(event: MouseEvent) {
    this.glowX = event.clientX;
    this.glowY = event.clientY;
  }

  onLogin() {
    alert('Login button clicked!');
    console.log('Username:', this.username);
    console.log('Password:', this.password);
  }
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  fullName = '';
  email = '';
  username = '';
  password = '';
  confirmPassword = '';

  constructor(private router: Router) {}

  onSignup() {
    const newUser = {
      fullName: this.fullName,
      email: this.email,
      username: this.username,
      password: this.password,
      role: 'User'
    };

    const existingUsers = localStorage.getItem('registeredUsers');
    const users = existingUsers ? JSON.parse(existingUsers) : [];

    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    alert('Signup successful!');
    this.router.navigate(['/']);
  }
}
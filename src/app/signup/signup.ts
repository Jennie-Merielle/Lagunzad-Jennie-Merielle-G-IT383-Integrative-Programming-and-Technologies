import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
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

  onSignup(form: NgForm) {
    if (form.invalid || this.password !== this.confirmPassword) {
      form.control.markAllAsTouched();
      return;
    }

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

    this.router.navigate(['/']);
  }
}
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
    alert('Signup successful!');
    this.router.navigate(['/']);
  }
}
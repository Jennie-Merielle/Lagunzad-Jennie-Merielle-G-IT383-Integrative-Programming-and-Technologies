import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { ValidationService } from '../validation/validation.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {

  fullName = '';
  email = '';
  username = '';
  password = '';
  confirmPassword = '';
  role: 'User' | 'Admin' = 'User';

  emailError = '';
  passwordError = '';
  confirmError = '';

  constructor(
    private router: Router,
    private auth: AuthService,
    private validate: ValidationService
  ) {}

  validateFields() {
    this.emailError = this.validate.getEmailError(this.email);
    this.passwordError = this.validate.getPasswordError(this.password);

    this.confirmError =
      this.validate.match(this.password, this.confirmPassword)
        ? ''
        : 'Passwords do not match';
  }

  onSignup(form: any) {

    this.validateFields();

    if (
      form.invalid ||
      this.emailError ||
      this.passwordError ||
      this.confirmError
    ) {
      return;
    }

    const success = this.auth.register({
      fullName: this.fullName,
      email: this.email,
      username: this.username,
      password: this.password,
      role: this.role
    });

    if (!success) {
      alert('Username already exists');
      return;
    }

    alert('Account created successfully!');
    this.router.navigate(['/']);
  }
}
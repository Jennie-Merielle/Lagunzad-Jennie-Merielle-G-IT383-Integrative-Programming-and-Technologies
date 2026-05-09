import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ValidationService {

  emailValid(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  passwordValid(password: string): boolean {
    // min 8 chars, 1 uppercase, 1 number, 1 special char
    return /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
  }

  passwordStrength(password: string): 'weak' | 'medium' | 'strong' {
    if (password.length < 8) return 'weak';

    let score = 0;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 1) return 'weak';
    if (score === 2) return 'medium';
    return 'strong';
  }

  match(a: string, b: string): boolean {
    return a === b;
  }

  getPasswordError(password: string): string {
    if (!password) return '';

    if (password.length < 8)
      return 'Password must be at least 8 characters';

    if (!/[A-Z]/.test(password))
      return 'Password must contain uppercase letter';

    if (!/\d/.test(password))
      return 'Password must contain number';

    if (!/[@$!%*?&]/.test(password))
      return 'Password must contain special character';

    return '';
  }

  getEmailError(email: string): string {
    if (!email) return 'Email is required';
    if (!this.emailValid(email)) return 'Invalid email format';
    return '';
  }
}
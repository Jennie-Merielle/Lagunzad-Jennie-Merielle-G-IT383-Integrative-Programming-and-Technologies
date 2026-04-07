import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-user.html',
  styleUrl: './admin-user.css'
})
export class AdminUser {
  selectedRole = '';

  constructor(private router: Router) {}

  selectRole(role: string) {
    this.selectedRole = role;

    // ⬇️ navigate after click
    if (role === 'Admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/user']);
    }
  }
}
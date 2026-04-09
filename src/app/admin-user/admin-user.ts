import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-user.html',
  styleUrls: ['./admin-user.css']
})
export class AdminUser {
  selectedRole = '';

  constructor(private router: Router) {}

  selectRole(role: string) {
    this.selectedRole = role;
    localStorage.setItem('role', role);

    if (role === 'Admin') {
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.router.navigate(['/user-dashboard']);
    }
  }
}
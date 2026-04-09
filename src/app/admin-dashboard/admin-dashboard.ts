import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <aside class="sidebar">
        <h2>𐙚˚࿔ Admin 𝜗𝜚˚</h2>
        <button (click)="setSection('overview')">Overview</button>
        <button (click)="setSection('users')">Manage Users</button>
        <button (click)="setSection('reports')">Reports</button>
        <button (click)="setSection('settings')">Settings</button>
        <button class="logout" (click)="logout()">Logout</button>
      </aside>

      <main class="content">
        <div class="top">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {{ username }}!</p>
        </div>

        <div class="cards">
          <div class="card">
            <h3>Total Users</h3>
            <p>{{ users.length }}</p>
          </div>
          <div class="card">
            <h3>Pending Reports</h3>
            <p>{{ reports.length }}</p>
          </div>
          <div class="card">
            <h3>System Status</h3>
            <p>Active</p>
          </div>
        </div>

        <section class="panel" *ngIf="activeSection === 'overview'">
          <h2>Overview</h2>
          <p>Admin can manage users, review reports, and control settings.</p>
        </section>

        <section class="panel" *ngIf="activeSection === 'users'">
          <h2>Manage Users</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of users">
                <td>{{ user.name }}</td>
                <td>{{ user.role }}</td>
                <td>{{ user.status }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section class="panel" *ngIf="activeSection === 'reports'">
          <h2>Reports</h2>
          <ul>
            <li *ngFor="let report of reports">{{ report }}</li>
          </ul>
        </section>

        <section class="panel" *ngIf="activeSection === 'settings'">
          <h2>Settings</h2>
          <p>System theme: Pink Mode</p>
          <p>Admin access: Enabled</p>
          <p>Notifications: On</p>
        </section>
      </main>
    </div>
  `,
  styles: [`
    * { box-sizing: border-box; font-family: 'Poppins', sans-serif; }

    .page {
      min-height: 100vh;
      display: grid;
      grid-template-columns: 250px 1fr;
      background: linear-gradient(135deg, #fff5fa, #ffdcea, #ffc1dd);
    }

    .sidebar {
      padding: 24px;
      margin: 18px;
      border-radius: 24px;
      background: rgba(255,255,255,0.35);
      backdrop-filter: blur(16px);
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 0 20px rgba(255, 105, 180, 0.12);
    }

    .sidebar h2 {
      color: #d63384;
      margin-bottom: 10px;
    }

    .sidebar button {
      border: none;
      padding: 12px;
      border-radius: 12px;
      background: rgba(255,255,255,0.6);
      color: #8b4c6b;
      font-weight: 600;
      cursor: pointer;
    }

    .sidebar button:hover {
      background: rgba(255,255,255,0.9);
    }

    .logout {
      margin-top: auto;
      background: linear-gradient(135deg, #ff4fa3, #ff85c1) !important;
      color: white !important;
    }

    .content {
      padding: 24px 24px 24px 0;
    }

    .top, .panel, .card {
      background: rgba(255,255,255,0.35);
      backdrop-filter: blur(16px);
      border-radius: 20px;
      box-shadow: 0 10px 24px rgba(255, 105, 180, 0.12);
    }

    .top {
      padding: 24px;
      margin-bottom: 20px;
    }

    .top h1 {
      margin: 0;
      color: #d63384;
    }

    .top p {
      margin-top: 6px;
      color: #8b4c6b;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-bottom: 20px;
    }

    .card {
      padding: 20px;
    }

    .card h3 {
      margin: 0 0 10px;
      color: #c2185b;
    }

    .card p {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      color: #d63384;
    }

    .panel {
      padding: 24px;
    }

    .panel h2 {
      margin-top: 0;
      color: #c2185b;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 12px;
    }

    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid rgba(255, 182, 193, 0.5);
      color: #8b4c6b;
    }

    ul {
      color: #8b4c6b;
      padding-left: 20px;
    }

    @media (max-width: 900px) {
      .page {
        grid-template-columns: 1fr;
      }

      .content {
        padding: 18px;
      }

      .cards {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminDashboard {
  username = localStorage.getItem('username') || 'Admin';
  role = localStorage.getItem('role');
  activeSection = 'overview';

  users = [
    { name: 'Jennie', role: 'Admin', status: 'Active' },
    { name: 'Maria', role: 'User', status: 'Active' },
    { name: 'John', role: 'User', status: 'Inactive' }
  ];

  reports = [
    'User registration report',
    'System activity report',
    'Monthly summary report'
  ];

  constructor(private router: Router) {
    if (this.role !== 'Admin') {
      this.router.navigate(['/admin-user']);
    }
  }

  setSection(section: string) {
    this.activeSection = section;
  }

  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    this.router.navigate(['/']);
  }
}
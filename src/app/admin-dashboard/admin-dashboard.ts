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
        <div class="brand">𐙚˚࿔ Admin</div>

        <button (click)="setSection('overview')">Overview</button>
        <button (click)="setSection('users')">Registered Users</button>
        <button (click)="setSection('reports')">Reports</button>
        <button (click)="setSection('settings')">Settings</button>

        <button class="logout" (click)="logout()">Log Out</button>
      </aside>

      <main class="content">
        <section class="hero">
          <div class="hero-tag">𝜗𝜚 Admin Dashboard</div>
          <h1>Welcome, {{ username }}</h1>
          <p>Manage users, reports, and system settings in one place.</p>
        </section>

        <section class="stats">
          <div class="stat-card">
            <span>Total Users</span>
            <h2>{{ registeredUsers.length }}</h2>
          </div>

          <div class="stat-card">
            <span>Reports</span>
            <h2>{{ reports.length }}</h2>
          </div>

          <div class="stat-card">
            <span>Status</span>
            <h2>Active</h2>
          </div>
        </section>

        <section class="panel" *ngIf="activeSection === 'overview'">
          <h3>𐙚˚࿔ Overview</h3>
          <p>
            This admin dashboard is for managing registered users and reviewing
            basic system information.
          </p>
        </section>

        <section class="panel" *ngIf="activeSection === 'users'">
          <div class="panel-head">
            <h3>𝜗𝜚 Registered Users</h3>
          </div>

          <div class="table-wrap" *ngIf="registeredUsers.length > 0; else noUsers">
            <table>
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Username</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let user of registeredUsers">
                  <td>{{ user.fullName }}</td>
                  <td>{{ user.email }}</td>
                  <td>{{ user.username }}</td>
                  <td>{{ user.role || 'User' }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ng-template #noUsers>
            <div class="empty-state">
              <p>No registered users yet.</p>
            </div>
          </ng-template>
        </section>

        <section class="panel" *ngIf="activeSection === 'reports'">
          <h3>𐙚˚࿔ Reports</h3>
          <ul>
            <li *ngFor="let report of reports">{{ report }}</li>
          </ul>
        </section>

        <section class="panel" *ngIf="activeSection === 'settings'">
          <h3>𝜗𝜚 Settings</h3>
          <p>Theme: Soft Pink</p>
          <p>Notifications: Enabled</p>
          <p>Admin Access: Enabled</p>
        </section>
      </main>
    </div>
  `,
  styles: [`
    * {
      box-sizing: border-box;
      font-family: 'Poppins', sans-serif;
    }

    .page {
      min-height: 100vh;
      display: grid;
      grid-template-columns: 240px 1fr;
      background:
        radial-gradient(circle at top left, #ffe8f1 0%, transparent 28%),
        radial-gradient(circle at bottom right, #ffd4e5 0%, transparent 30%),
        linear-gradient(135deg, #fff8fb, #fde7f0, #f9dce8);
      padding: 18px;
      gap: 18px;
    }

    .sidebar {
      background: rgba(255, 255, 255, 0.42);
      border: 1px solid rgba(255, 255, 255, 0.55);
      backdrop-filter: blur(18px);
      border-radius: 28px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 12px 32px rgba(210, 94, 145, 0.10);
    }

    .brand {
      font-size: 24px;
      font-weight: 700;
      color: #cc3f86;
      margin-bottom: 10px;
    }

    .sidebar button {
      border: none;
      background: rgba(255, 255, 255, 0.60);
      color: #8f5572;
      padding: 12px 14px;
      border-radius: 16px;
      text-align: left;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: 0.25s ease;
    }

    .sidebar button:hover {
      background: rgba(255, 255, 255, 0.9);
      color: #c93680;
      transform: translateX(4px);
    }

    .logout {
      margin-top: auto;
      background: linear-gradient(135deg, #f857a6, #f08bc1) !important;
      color: white !important;
      text-align: center !important;
    }

    .content {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .hero,
    .stat-card,
    .panel {
      background: rgba(255, 255, 255, 0.42);
      border: 1px solid rgba(255, 255, 255, 0.55);
      backdrop-filter: blur(18px);
      border-radius: 28px;
      box-shadow: 0 12px 32px rgba(210, 94, 145, 0.10);
    }

    .hero {
      padding: 28px;
    }

    .hero-tag {
      color: #c93680;
      font-weight: 600;
      margin-bottom: 10px;
      font-size: 14px;
    }

    .hero h1 {
      margin: 0;
      font-size: 38px;
      color: #cc3f86;
      font-weight: 700;
    }

    .hero p {
      margin-top: 10px;
      color: #8f5572;
      font-size: 15px;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }

    .stat-card {
      padding: 22px;
    }

    .stat-card span {
      color: #9a6780;
      font-size: 14px;
    }

    .stat-card h2 {
      margin: 10px 0 0;
      font-size: 30px;
      color: #cc3f86;
      font-weight: 700;
    }

    .panel {
      padding: 24px;
    }

    .panel h3 {
      margin-top: 0;
      margin-bottom: 16px;
      color: #c93680;
      font-size: 22px;
    }

    .panel p,
    .panel li {
      color: #8f5572;
      line-height: 1.7;
      font-size: 15px;
    }

    .panel-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .table-wrap {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      overflow: hidden;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.55);
    }

    thead {
      background: rgba(248, 87, 166, 0.10);
    }

    th, td {
      padding: 14px 16px;
      text-align: left;
      border-bottom: 1px solid rgba(222, 170, 194, 0.35);
      color: #8f5572;
      font-size: 14px;
    }

    th {
      color: #c93680;
      font-weight: 700;
    }

    .empty-state {
      padding: 20px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.45);
      text-align: center;
    }

    ul {
      padding-left: 20px;
      margin: 0;
    }

    @media (max-width: 950px) {
      .page {
        grid-template-columns: 1fr;
      }

      .stats {
        grid-template-columns: 1fr;
      }

      .hero h1 {
        font-size: 30px;
      }
    }
  `]
})
export class AdminDashboard {
  username = localStorage.getItem('username') || 'Admin';
  role = localStorage.getItem('role');
  activeSection = 'overview';

  reports = [
    'Monthly user activity summary',
    'Registration review report',
    'System maintenance update'
  ];

  registeredUsers: any[] = [];

  constructor(private router: Router) {
    if (this.role !== 'Admin') {
      this.router.navigate(['/admin-user']);
    }

    const savedUsers = localStorage.getItem('registeredUsers');
    this.registeredUsers = savedUsers ? JSON.parse(savedUsers) : [];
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
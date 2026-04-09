import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <aside class="sidebar">
        <h2>𐙚˚࿔ User 𝜗𝜚</h2>
        <button (click)="setSection('overview')">Overview</button>
        <button (click)="setSection('profile')">Profile</button>
        <button (click)="setSection('tasks')">My Tasks</button>
        <button (click)="setSection('notifications')">Notifications</button>
        <button class="logout" (click)="logout()">Logout</button>
      </aside>

      <main class="content">
        <div class="top">
          <h1>User Dashboard</h1>
          <p>Welcome, {{ username }}!</p>
        </div>

        <div class="cards">
          <div class="card">
            <h3>My Tasks</h3>
            <p>{{ tasks.length }}</p>
          </div>
          <div class="card">
            <h3>Notifications</h3>
            <p>{{ notifications.length }}</p>
          </div>
          <div class="card">
            <h3>Status</h3>
            <p>Active</p>
          </div>
        </div>

        <section class="panel" *ngIf="activeSection === 'overview'">
          <h2>Overview</h2>
          <p>This dashboard is for users only. You can check your profile, tasks, and notifications here.</p>
        </section>

        <section class="panel" *ngIf="activeSection === 'profile'">
          <h2>Profile</h2>
          <p><strong>Name:</strong> {{ username }}</p>
          <p><strong>Role:</strong> User</p>
          <p><strong>Email:</strong> user@example.com</p>
        </section>

        <section class="panel" *ngIf="activeSection === 'tasks'">
          <h2>My Tasks</h2>
          <ul>
            <li *ngFor="let task of tasks">{{ task }}</li>
          </ul>
        </section>

        <section class="panel" *ngIf="activeSection === 'notifications'">
          <h2>Notifications</h2>
          <ul>
            <li *ngFor="let note of notifications">{{ note }}</li>
          </ul>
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

    .panel p, .panel li {
      color: #8b4c6b;
    }

    ul {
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
export class UserDashboard {
  username = localStorage.getItem('username') || 'User';
  role = localStorage.getItem('role');
  activeSection = 'overview';

  tasks = [
    'Complete profile setup',
    'Check notifications',
    'Review latest updates'
  ];

  notifications = [
    'Welcome to your user dashboard',
    'Your profile was viewed',
    'You have 3 pending tasks'
  ];

  constructor(private router: Router) {
    if (this.role !== 'User') {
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
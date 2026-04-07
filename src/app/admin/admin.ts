import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page">
      <div class="box">
        <h1> 𐙚˚࿔ Admin Page 𝜗𝜚˚</h1>
        <p>You are logged in as an admin.</p>
        <a routerLink="/admin-user" class="btn">Back</a>
      </div>
    </div>
  `,
  styles: [`
    * {
      box-sizing: border-box;
      font-family: 'Poppins', sans-serif;
    }

    .page {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background:
        radial-gradient(circle at top left, #ffe6f1 0%, transparent 30%),
        radial-gradient(circle at bottom right, #ffc9df 0%, transparent 30%),
        linear-gradient(135deg, #fff5fa, #ffdcea, #ffc1dd);
      padding: 20px;
    }

    .box {
      width: 100%;
      max-width: 420px;
      text-align: center;
      padding: 35px 25px;
      border-radius: 28px;
      background: rgba(255, 255, 255, 0.30);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.45);
      box-shadow: 0 20px 60px rgba(255, 105, 180, 0.18);
    }

    h1 {
      color: #d63384;
      margin-bottom: 12px;
    }

    p {
      color: #8b4c6b;
      margin-bottom: 22px;
      font-size: 15px;
    }

    .btn {
      display: inline-block;
      padding: 12px 24px;
      border-radius: 14px;
      text-decoration: none;
      color: white;
      font-weight: 700;
      background: linear-gradient(135deg, #ff4fa3, #ff7dbb);
      box-shadow: 0 10px 24px rgba(255, 79, 163, 0.28);
    }
  `]
})
export class Admin {}
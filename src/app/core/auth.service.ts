import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usersKey = 'registeredUsers';

  constructor() {
    const users = this.getUsers();

    if (users.length === 0) {
      localStorage.setItem(this.usersKey, JSON.stringify([
        {
          fullName: 'Admin',
          email: 'admin@test.com',
          username: 'admin',
          password: 'admin123',
          role: 'Admin'
        }
      ]));
    }
  }

  getUsers() {
    return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
  }

  register(user: any): boolean {
    const users = this.getUsers();

    const exists = users.find((u: any) => u.username === user.username);
    if (exists) return false;

    users.push(user);
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return true;
  }

  login(username: string, password: string) {
    const users = this.getUsers();
    return users.find((u: any) =>
      u.username === username && u.password === password
    );
  }
}
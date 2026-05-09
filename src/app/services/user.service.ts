import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private storageKey = 'registeredUsers';

  getUsers(): User[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveUsers(users: User[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  addUser(user: User) {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  }

  findUser(username: string, password: string): User | undefined {
    return this.getUsers().find(
      u => u.username === username && u.password === password
    );
  }

  setSession(user: User) {
    localStorage.setItem('username', user.username);
    localStorage.setItem('role', user.role);
  }

  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('role');
  }
}
import { Routes } from '@angular/router';
import { Login } from './login/login';
import { AdminUser } from './admin-user/admin-user';
import { Admin } from './admin/admin';
import { User } from './user/user';
import { Signup } from './signup/signup';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'admin-user', component: AdminUser },
  { path: 'admin', component: Admin },
  { path: 'user', component: User },
  { path: 'signup', component: Signup }
];
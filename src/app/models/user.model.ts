export interface User {
  fullName: string;
  email: string;
  username: string;
  password: string;
  role: 'User' | 'Admin';
}
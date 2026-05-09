export interface RegisteredUser {
  fullName: string;
  email: string;
  username: string;
  password: string;
  role: 'User' | 'Admin';
}
import { Router } from '@angular/router';

export class BaseDashboard {

  constructor(protected router: Router) {}

  protectRoute(expectedRole: string) {
    const role = localStorage.getItem('role');

    if (role !== expectedRole) {
      this.router.navigate(['/']);
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
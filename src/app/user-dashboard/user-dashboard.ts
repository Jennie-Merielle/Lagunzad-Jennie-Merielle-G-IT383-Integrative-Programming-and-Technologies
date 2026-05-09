import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseDashboard } from '../core/base-dashboard';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css']
})
export class UserDashboard extends BaseDashboard {

  editMode = false;

  username = '';

  profileImage = 'assets/default.png';

  portfolio = {
    about: '',
    hobbies: '',
    skills: '',
    education: '',
    contact: ''
  };

  constructor(router: Router) {
    super(router);

    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.username = user.username || 'User';

    const saved = JSON.parse(localStorage.getItem('portfolio') || '{}');
    this.portfolio = {
      about: saved.about || '',
      hobbies: saved.hobbies || '',
      skills: saved.skills || '',
      education: saved.education || '',
      contact: saved.contact || ''
    };

    this.profileImage = saved.profileImage || 'assets/default.png';
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  save() {
    localStorage.setItem('portfolio', JSON.stringify({
      ...this.portfolio,
      profileImage: this.profileImage
    }));
    this.editMode = false;
  }

  changeImage(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      this.profileImage = reader.result as string;
    };

    if (file) reader.readAsDataURL(file);
  }

  override logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
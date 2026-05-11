import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.scss']
})
export class AdminLoginComponent {
  username = '';
  password = '';
  error = '';
  loading = false;

  constructor(private adminService: AdminService, private router: Router) {
    if (this.adminService.isLoggedIn()) {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  login() {
    this.error = '';
    this.loading = true;
    setTimeout(() => {
      if (this.adminService.login(this.username, this.password)) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.error = 'Identifiants incorrects !';
        this.loading = false;
      }
    }, 800);
  }
}
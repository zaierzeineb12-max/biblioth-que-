import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly ADMIN = { username: 'admin', password: 'admin123' };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  login(username: string, password: string): boolean {
    if (username === this.ADMIN.username && password === this.ADMIN.password) {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('isAdmin', 'true');
      }
      return true;
    }
    return false;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('isAdmin');
    }
  }

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('isAdmin') === 'true';
    }
    return false;
  }
}
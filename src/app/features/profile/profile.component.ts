import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="profile-page">
      <div class="profile-header">
        <h1>Profile</h1>
        <p>Manage your account details</p>
      </div>

      <section class="profile-card">
        <h2>Welcome back!</h2>
        <p>This page is under construction for the POC.</p>
        <a routerLink="/home" class="btn btn-primary">Return Home</a>
      </section>
    </div>
  `,
  styles: [
    `
      .profile-page {
        max-width: 860px;
        margin: 0 auto;
        padding: 3rem 1.5rem;
      }

      .profile-header {
        margin-bottom: 2rem;
      }

      .profile-card {
        background: white;
        border-radius: 16px;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
        padding: 2.5rem;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.9rem 1.6rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 10px;
        text-decoration: none;
        font-weight: 600;
        margin-top: 1.5rem;
      }
    `
  ]
})
export class ProfileComponent {}

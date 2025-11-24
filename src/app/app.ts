import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { FormsModule } from '@angular/forms'; // Se requiere para el menú móvil
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
      
      <header class="bg-blue-600 shadow-lg">
        <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <a [routerLink]="['/']" class="text-xl font-extrabold text-white hover:text-blue-200 transition">
            🔬 Sistema Laboratorio
          </a>
          
          <div class="hidden md:flex space-x-4 items-center">
            @if (!authService.isAuthenticated()) {
              <a [routerLink]="['/login']" class="px-3 py-2 rounded-lg text-white hover:bg-blue-700 transition">Iniciar Sesión</a>
              <a [routerLink]="['/register']" class="px-3 py-2 rounded-lg bg-white text-blue-600 hover:bg-blue-100 transition font-semibold">Registrarse</a>
            }
            @if (authService.isAuthenticated()) {
              <span class="text-sm text-white mr-3">Hola, {{ authService.currentUser()?.nombreCompleto }} ({{ authService.currentRole() }})</span>
              <a [routerLink]="['/dashboard']" class="px-3 py-2 rounded-lg text-white hover:bg-blue-700 transition">Dashboard</a>
              <a [routerLink]="['/labs']" class="px-3 py-2 rounded-lg text-white hover:bg-blue-700 transition">Laboratorios</a>
              <a [routerLink]="['/results']" class="px-3 py-2 rounded-lg text-white hover:bg-blue-700 transition">Resultados</a>
              <button (click)="authService.logout()" class="px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition font-semibold shadow-md">Cerrar Sesión</button>
            }
          </div>

          <button (click)="toggleMobileMenu()" class="md:hidden text-white focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </nav>
        
        @if (isMobileMenuOpen) {
          <div class="md:hidden px-4 pt-2 pb-3 space-y-2 sm:px-3 bg-blue-500 shadow-inner">
            @if (!authService.isAuthenticated()) {
              <a [routerLink]="['/login']" (click)="toggleMobileMenu()" class="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-blue-700 transition">Iniciar Sesión</a>
              <a [routerLink]="['/register']" (click)="toggleMobileMenu()" class="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-blue-600 bg-white hover:bg-blue-100 transition">Registrarse</a>
            }
            @if (authService.isAuthenticated()) {
              <div class="text-sm text-white px-3 py-1 font-semibold border-b border-blue-400 mb-2">Usuario: {{ authService.currentUser()?.nombreCompleto }}</div>
              <a [routerLink]="['/dashboard']" (click)="toggleMobileMenu()" class="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-blue-700 transition">Dashboard</a>
              <a [routerLink]="['/labs']" (click)="toggleMobileMenu()" class="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-blue-700 transition">Laboratorios</a>
              <a [routerLink]="['/results']" (click)="toggleMobileMenu()" class="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-blue-700 transition">Resultados</a>
              <button (click)="authService.logout(); toggleMobileMenu()" class="block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-red-500 text-white hover:bg-red-600 transition">Cerrar Sesión</button>
            }
          </div>
        }
      </header>

      <main class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
})
export class AppComponent {
  authService = inject(AuthService);
  isMobileMenuOpen: boolean = false;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}

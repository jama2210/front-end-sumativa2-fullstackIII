import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="p-8 bg-white shadow-2xl rounded-xl w-full mx-auto">
      <h1 class="text-4xl font-bold text-gray-800 mb-6">🔬 Panel de Control</h1>
      
      @if (authService.currentUser()) {
        <p class="text-lg text-gray-600 mb-10">
          Bienvenido(a), 
          <strong>{{ authService.currentUser()?.nombreCompleto }}</strong>
          (Rol: 
          <span class="font-semibold text-blue-600">
            {{ authService.currentRole() }}
          </span>).
        </p>
      }

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <a [routerLink]="['/labs']" class="card-link bg-green-500 hover:bg-green-600">
          🏥 Laboratorios Disponibles
        </a>

        @if (authService.currentRole() === 'Paciente') {
          <a [routerLink]="['/results']" class="card-link bg-teal-500 hover:bg-teal-600">
            📊 Mis Resultados
          </a>
        }

        @if (authService.currentRole() === 'Técnico') {
          <a [routerLink]="['/results/create']" class="card-link bg-indigo-500 hover:bg-indigo-600">
            ➕ Registrar Resultado
          </a>
        }

        @if (authService.currentRole() === 'ADMIN') {

          <div class="col-span-3 text-xl mt-8 font-semibold text-gray-700">
            ⚙ Gestión Administrativa
          </div>

          <a [routerLink]="['/users/admin']" class="card-link bg-red-500 hover:bg-red-600">
            👥 Administrar Usuarios
          </a>

          <a [routerLink]="['/labs/admin']" class="card-link bg-orange-500 hover:bg-orange-600">
            🧪 Gestionar Laboratorios
          </a>

        }
      </div>
    </div>
  `,
  styles: [`
    .card-link {
      @apply flex flex-col items-center justify-center p-6 text-white text-lg
             font-semibold rounded-xl shadow-lg transition hover:scale-105;
    }
  `]
})
export class DashboardComponent {
  authService = inject(AuthService);
}

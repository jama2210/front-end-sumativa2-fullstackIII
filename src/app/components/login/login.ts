import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 bg-white shadow-2xl rounded-xl w-full md:max-w-lg mx-auto transform transition duration-500">
      <h2 class="text-3xl font-extrabold text-gray-900 mb-6 text-center">🔐 Iniciar Sesión</h2>
      
      <form [formGroup]="loginForm" (ngSubmit)="login()">
        
        @if (errorMessage) {
          <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4" role="alert">
            <span class="block sm:inline">{{ errorMessage }}</span>
          </div>
        }

        <!-- Email -->
        <div class="mb-4">
          <label for="loginEmail" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
          <input id="loginEmail" type="email" formControlName="email" 
                 class="form-input" placeholder="ejemplo@laboratorio.cl">
          @if (loginForm.controls['email'].invalid && loginForm.controls['email'].touched) {
            <p class="text-red-500 text-xs mt-1">El correo es obligatorio y debe ser válido.</p>
          }
        </div>
        
        <!-- Contraseña -->
        <div class="mb-6">
          <label for="loginPassword" class="block text-sm font-medium text-gray-700">Contraseña</label>
          <input id="loginPassword" type="password" formControlName="contrasena" 
                 class="form-input" placeholder="********">
          @if (loginForm.controls['contrasena'].invalid && loginForm.controls['contrasena'].touched) {
            <p class="text-red-500 text-xs mt-1">La contraseña es obligatoria.</p>
          }
        </div>
        
        <button type="submit" [disabled]="loginForm.invalid || isLoading" 
                class="w-full flex justify-center py-3 px-4 rounded-lg shadow-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition duration-150">
          @if (isLoading) {
            Cargando...
          } @else {
            Entrar
          }
        </button>
      </form>
      
      <div class="text-center mt-4">
        <a [routerLink]="['/recover']" class="text-sm text-blue-600 hover:text-blue-500 cursor-pointer">¿Olvidaste tu contraseña?</a>
      </div>
      <div class="text-center mt-2">
        <span class="text-sm text-gray-600">¿No tienes cuenta? </span>
        <a [routerLink]="['/register']" class="text-sm text-green-600 hover:text-green-500 font-medium cursor-pointer">Regístrate aquí</a>
      </div>
    </div>
  `,
  styles: [`
    .form-input {
      @apply mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500 transition duration-150;
    }
  `]
})
export class LoginComponent {
  private fb: FormBuilder = inject(FormBuilder);
  private authService: AuthService = inject(AuthService);

  isLoading: boolean = false;
  errorMessage: string | null = null;
  
  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    contrasena: ['', Validators.required],
  });

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = null;

    this.authService.login(this.loginForm.value)
      .subscribe({
        next: (user) => {
          this.isLoading = false;
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
          this.isLoading = false;
        }
      });
  }
}
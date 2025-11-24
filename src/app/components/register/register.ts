import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 bg-white shadow-2xl rounded-xl w-full md:max-w-lg mx-auto">
      <h2 class="text-3xl font-extrabold text-gray-900 mb-6 text-center">📝 Registro de Nuevo Usuario</h2>
      
      <form [formGroup]="registerForm" (ngSubmit)="register()">

        @if (errorMessage) {
          <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4" role="alert">
            <span class="block sm:inline">{{ errorMessage }}</span>
          </div>
        }
        
        <div class="mb-4">
          <label for="name" class="block text-sm font-medium text-gray-700">Nombre Completo</label>
          <input id="name" type="text" formControlName="nombreCompleto" class="form-input">
          <div *ngIf="registerForm.controls['nombreCompleto'].invalid && registerForm.controls['nombreCompleto'].touched" class="text-red-500 text-xs mt-1">El nombre es obligatorio.</div>
        </div>
        
        <div class="mb-4">
          <label for="registerEmail" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
          <input id="registerEmail" type="email" formControlName="email" class="form-input">
          <div *ngIf="registerForm.controls['email'].invalid && registerForm.controls['email'].touched" class="text-red-500 text-xs mt-1">El correo es obligatorio y debe ser válido.</div>
        </div>

        <div class="mb-4">
          <label for="rol" class="block text-sm font-medium text-gray-700">Tipo de Usuario (Rol)</label>
          <select id="rol" formControlName="nombreRol" class="form-input">
              <option value="Paciente">Paciente</option>
              <option value="Técnico">Técnico de Laboratorio</option>
          </select>
        </div>
        
        <div class="mb-6">
          <label for="registerPassword" class="block text-sm font-medium text-gray-700">Contraseña</label>
          <input id="registerPassword" type="password" formControlName="contrasena" class="form-input">
          @if (registerForm.controls['contrasena'].invalid && registerForm.controls['contrasena'].touched) {
            <ul class="text-red-500 text-xs mt-1 list-disc ml-4 space-y-1 font-semibold">
              @if (registerForm.controls['contrasena'].errors?.['required']) { <li>La contraseña es obligatoria.</li> }
              @if (registerForm.controls['contrasena'].errors?.['minlength']) { <li>1. Mínimo 8 caracteres.</li> }
              @if (registerForm.controls['contrasena'].errors?.['maxlength']) { <li>2. Máximo 20 caracteres.</li> }
              @if (registerForm.controls['contrasena'].errors?.['pattern']) { <li>3 y 4. Debe contener letras mayúsculas, minúsculas, números y un carácter especial (!@#$%^&*).</li> }
            </ul>
          }
        </div>
        
        <button type="submit" [disabled]="registerForm.invalid || isLoading" 
                class="w-full flex justify-center py-3 px-4 rounded-lg shadow-md text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 transition duration-150">
          @if (isLoading) {
            Cargando...
          } @else {
            Crear Cuenta
          }
        </button>
      </form>

      <div class="text-center mt-4">
        <span class="text-sm text-gray-600">¿Ya tienes cuenta? </span>
        <a [routerLink]="['/login']" class="text-sm text-blue-600 hover:text-blue-500 font-medium cursor-pointer">Inicia sesión</a>
      </div>
    </div>
  `,
  styles: [`
    .form-input {
      @apply mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500 transition duration-150;
    }
  `]
})
export class RegisterComponent {
  private fb: FormBuilder = inject(FormBuilder);
  private authService: AuthService = inject(AuthService);

  isLoading: boolean = false;
  errorMessage: string | null = null;
  
  private passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()]).+$/;

  registerForm: FormGroup = this.fb.group({
    nombreCompleto: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    nombreRol: ['Paciente', Validators.required], // Valor por defecto
    contrasena: ['', [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(20),
      Validators.pattern(this.passwordPattern),
    ]],
  });

  register() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;

    this.authService.register(this.registerForm.value)
      .subscribe({
        next: () => {
          this.isLoading = false;
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
          this.isLoading = false;
        }
      });
  }
}
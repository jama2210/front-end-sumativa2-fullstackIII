import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-recover',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <div class="p-6 bg-white shadow-2xl rounded-xl md:max-w-lg mx-auto">
      <h2 class="text-3xl font-extrabold text-gray-900 mb-6 text-center">🔑 Recuperar Contraseña</h2>
      <p class="mb-6 text-gray-600 text-center">Ingresa tu correo electrónico para enviarte las instrucciones de recuperación.</p>
      
      <form [formGroup]="recoverForm" (ngSubmit)="sendRecoveryLink()">
        
        <div class="mb-6">
          <label for="recoverEmail" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
          <input id="recoverEmail" type="email" formControlName="email"
                 class="form-input" placeholder="ejemplo@laboratorio.cl">
          @if (recoverForm.controls['email'].invalid && recoverForm.controls['email'].touched) {
            <p class="text-red-500 text-xs mt-1">El correo es obligatorio y debe ser válido.</p>
          }
        </div>
        
        <button type="submit" [disabled]="recoverForm.invalid"
                class="w-full flex justify-center py-3 px-4 rounded-lg shadow-md text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-700 disabled:opacity-50 transition duration-150">
          Enviar Enlace de Recuperación
        </button>
      </form>

      <div class="text-center mt-4">
        <a [routerLink]="['/login']" class="text-sm text-blue-600 hover:text-blue-500 cursor-pointer">Volver al inicio de sesión</a>
      </div>
    </div>
  `,
  styles: [`
    .form-input {
      @apply mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500 transition duration-150;
    }
  `]
})
export class RecoverComponent {
  private fb: FormBuilder = inject(FormBuilder);
  
  recoverForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  sendRecoveryLink() {
    if (this.recoverForm.valid) {
      console.log('Solicitud de recuperación enviada para:', this.recoverForm.value.email);
      alert('Simulación: Se ha enviado un enlace de recuperación a tu correo.');
    } else {
      this.recoverForm.markAllAsTouched();
    }
  }
}
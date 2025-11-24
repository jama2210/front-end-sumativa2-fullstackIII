import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ResultsService } from '../../services/results.service';
import { LabsService } from '../../services/labs.service';
import { Router } from '@angular/router';

export interface ResultadoAnalisisPayload {
  usuarioId: number;
  laboratorioId: number;
  descripcion: string;
  valor: string;
  fecha?: string;
}

@Component({
  selector: 'app-result-register',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="p-6 bg-white rounded-xl shadow max-w-2xl mx-auto">
      <h2 class="text-2xl font-semibold mb-4">➕ Registrar Resultado</h2>

      <form [formGroup]="form" (ngSubmit)="submit()">
        <div class="mb-3">
          <label class="block text-sm font-medium">Usuario (ID)</label>
          <input type="number" formControlName="usuarioId" class="form-input" />
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium">Laboratorio</label>
          <select formControlName="laboratorioId" class="form-input">
            <option [value]="null">-- Seleccione --</option>
            <option *ngFor="let l of labs" [value]="l.id">{{ l.nombre }}</option>
          </select>
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium">Descripción</label>
          <input type="text" formControlName="descripcion" class="form-input" />
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium">Valor</label>
          <input type="text" formControlName="valor" class="form-input" />
        </div>

        <div class="mb-4">
          <label class="block text-sm font-medium">Fecha</label>
          <input type="date" formControlName="fecha" class="form-input" />
        </div>

        <div *ngIf="error" class="text-red-600 mb-3">{{ error }}</div>
        <button type="submit" [disabled]="form.invalid || loading" class="btn-primary">
          <span *ngIf="loading">Guardando...</span>
          <span *ngIf="!loading">Crear Resultado</span>
        </button>
      </form>
    </div>
  `,
  styles: [`
    .form-input { padding: .5rem; display: block; width: 100%; border: 1px solid #e2e8f0; border-radius: .5rem; }
    .btn-primary { background: #4f46e5; color: white; padding: .5rem 1rem; border-radius: .5rem; }
  `]
})
export class ResultRegisterComponent {
  private fb = inject(FormBuilder);
  private results = inject(ResultsService);
  private labsSvc = inject(LabsService);
  private router = inject(Router);

  form = this.fb.group({
    usuarioId: [null, Validators.required],
    laboratorioId: [null, Validators.required],
    descripcion: ['', Validators.required],
    valor: ['', Validators.required],
    fecha: [new Date().toISOString().slice(0,10), Validators.required]
  });

  labs: any[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    this.loadLabs();
  }

  loadLabs() {
    this.labsSvc.listAll().subscribe({
      next: (res) => this.labs = res || [],
      error: (err) => {
        console.error('Error labs', err);
        this.labs = [];
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = null;

    // Normalizar valores del formulario a tipos esperados por la API
    const fv = this.form.value;
    const payload: ResultadoAnalisisPayload = {
      usuarioId: Number(fv.usuarioId),
      laboratorioId: Number(fv.laboratorioId),
      descripcion: (fv.descripcion ?? '').toString(),
      valor: (fv.valor ?? '').toString(),
      fecha: fv.fecha ? fv.fecha.toString() : undefined
    };

    this.results.create(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/results']);
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudo crear el resultado.';
        this.loading = false;
      }
    });
  }
}

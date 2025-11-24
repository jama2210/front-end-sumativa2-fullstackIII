import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabsService } from '../../services/labs.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

export interface Laboratorio {
  id?: number;
  nombre: string;
  direccion: string;
  telefono: string;
}

export type LaboratorioPayload = Partial<Laboratorio>;

@Component({
  selector: 'app-labs-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="p-6 bg-white rounded-xl shadow">
      <h2 class="text-2xl font-semibold mb-4">🧪 Gestión de Laboratorios</h2>

      <form [formGroup]="form" (ngSubmit)="save()">
        <input formControlName="id" type="hidden" />
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input formControlName="nombre" placeholder="Nombre" class="form-input" />
          <input formControlName="direccion" placeholder="Dirección" class="form-input" />
          <input formControlName="telefono" placeholder="Teléfono" class="form-input" />
        </div>
        <div class="mt-3">
          <button class="btn" type="submit">Guardar</button>
          <button type="button" (click)="reset()" class="btn ml-2">Nuevo</button>
        </div>
      </form>

      <hr class="my-4" />

      <ul class="space-y-3">
        <li *ngFor="let l of labs" class="p-3 border rounded flex justify-between items-center">
          <div>
            <div class="font-semibold">{{ l.nombre }}</div>
            <div class="text-xs text-gray-500">{{ l.direccion }}</div>
          </div>
          <div>
            <button (click)="edit(l)" class="mr-2 text-blue-600">Editar</button>
            <button (click)="remove(l.id)" class="text-red-600">Eliminar</button>
          </div>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .form-input { padding: .5rem; border-radius: .375rem; border: 1px solid #e5e7eb; width: 100%; }
    .btn { background: #4f46e5; color: #fff; padding: .4rem .8rem; border-radius: .375rem; }
  `]
})
export class LabsAdminComponent implements OnInit {
  private labsSvc = inject(LabsService);
  private fb = inject(FormBuilder);

  labs: LaboratorioPayload[] = [];
  form = this.fb.group({
    id: [null],
    nombre: [''],
    direccion: [''],
    telefono: ['']
  });

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.labsSvc.listAll().subscribe({
      next: (res) => this.labs = res || [],
      error: (err) => console.error(err)
    });
  }

  save() {
    const value = this.form.value as { id?: number | null; nombre?: string; direccion?: string; telefono?: string };

    const payload: LaboratorioPayload = {
      nombre: (value.nombre ?? '').toString(),
      direccion: value.direccion ?? undefined,
      telefono: value.telefono ?? undefined
    };

    if (value.id != null) {
      const idNum = Number(value.id);
      this.labsSvc.update(idNum, payload).subscribe({
        next: () => { this.reset(); this.load(); },
        error: (err) => console.error('Error update', err)
      });
    } else {
      this.labsSvc.create(payload).subscribe({
        next: () => { this.reset(); this.load(); },
        error: (err) => console.error('Error create', err)
      });
    }
  }

  edit(l: any) {
    this.form.patchValue({
      id: l.id ?? null,
      nombre: l.nombre ?? '',
      direccion: l.direccion ?? '',
      telefono: l.telefono ?? ''
    });
  }

  reset() {
    this.form.reset({ id: null, nombre: '', direccion: '', telefono: ''});
  }

  remove(id?: number) {
    if (id == null) return;
    this.labsSvc.delete(Number(id)).subscribe({
      next: () => this.load(),
      error: (err) => console.error('Error delete', err)
    });
  }
}

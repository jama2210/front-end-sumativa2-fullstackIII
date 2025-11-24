import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService, UserDto } from '../../services/users.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-users-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="p-6 bg-white rounded-xl shadow">
      <h2 class="text-2xl font-semibold mb-4">👥 Administración de Usuarios</h2>

      <form [formGroup]="form" (ngSubmit)="save()">
        <input formControlName="idUsuario" type="hidden" />
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input formControlName="nombreCompleto" placeholder="Nombre completo" class="form-input" />
          <input formControlName="email" placeholder="Email" class="form-input" />
          <select formControlName="nombreRol" class="form-input">
            <option value="ADMIN">ADMIN</option>
            <option value="Paciente">Paciente</option>
            <option value="Técnico">Técnico</option>
          </select>
        </div>
        <div class="mt-3">
          <button class="btn" type="submit">Guardar</button>
          <button type="button" (click)="reset()" class="btn ml-2">Nuevo</button>
        </div>
      </form>

      <hr class="my-4" />

      <ul class="space-y-3">
        <li *ngFor="let u of users" class="p-3 border rounded flex justify-between items-center">
          <div>
            <div class="font-semibold">{{ u.nombreCompleto }}</div>
            <div class="text-xs text-gray-500">{{ u.email }}</div>
            <div class="text-sm text-gray-700">Rol: {{ u.nombreRol || u.rol?.nombre }}</div>
          </div>
          <div>
            <button (click)="edit(u)" class="mr-2 text-blue-600">Editar</button>
            <button (click)="remove(u.idUsuario)" class="text-red-600">Eliminar</button>
          </div>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .form-input { padding: .5rem; border-radius: .375rem; border: 1px solid #e5e7eb; width: 100%; }
    .btn { background: #ef4444; color: #fff; padding: .4rem .8rem; border-radius: .375rem; }
  `]
})
export class UsersAdminComponent implements OnInit {
  private usersSvc = inject(UsersService);
  private fb = inject(FormBuilder);

  users: UserDto[] = [];
  form = this.fb.group({
    idUsuario: [null],
    nombreCompleto: [''],
    email: [''],
    nombreRol: ['Paciente']
  });

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.usersSvc.listAll().subscribe({
      next: (res) => this.users = res || [],
      error: (err) => console.error(err)
    });
  }

  save() {
    const val = this.form.value as { idUsuario?: number | null; nombreCompleto?: string; email?: string; nombreRol?: string };

    const payload: UserDto = {
      idUsuario: val.idUsuario != null ? Number(val.idUsuario) : undefined,
      nombreCompleto: (val.nombreCompleto ?? '').toString(),
      email: (val.email ?? '').toString(),
      nombreRol: (val.nombreRol ?? '').toString()
    };

    if (val.idUsuario != null) {
      const idNum = Number(val.idUsuario);
      this.usersSvc.update(idNum, payload).subscribe({
        next: () => { this.reset(); this.load(); },
        error: (err) => console.error('Error update user', err)
      });
    } else {
      const createPayload = { ...payload, contrasena: 'Admin123%' };
      this.usersSvc.create(createPayload as any).subscribe({
        next: () => { this.reset(); this.load(); },
        error: (err) => console.error('Error create user', err)
      });
    }
  }

  edit(u: any) {
    const rolName = u.nombreRol ?? u.rol?.nombre ?? 'Paciente';
    this.form.patchValue({
      idUsuario: u.idUsuario ?? null,
      nombreCompleto: u.nombreCompleto ?? '',
      email: u.email ?? '',
      nombreRol: rolName
    });
  }

  reset() {
    this.form.reset({ idUsuario: null, nombreCompleto: '', email: '', nombreRol: 'Paciente' });
  }

  remove(id?: number) {
    if (id == null) return;
    this.usersSvc.delete(Number(id)).subscribe({
      next: () => this.load(),
      error: (err) => console.error('Error delete user', err)
    });
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabsService, Laboratorio } from '../../services/labs.service';

@Component({
  selector: 'app-labs-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-xl shadow">
      <h2 class="text-2xl font-semibold mb-4">🏥 Laboratorios</h2>

      <div *ngIf="loading" class="text-sm text-gray-500">Cargando laboratorios...</div>
      <ul *ngIf="!loading && labs.length > 0" class="space-y-3">
        <li *ngFor="let l of labs" class="p-4 border rounded-lg">
          <div class="font-semibold">{{ l.nombre }}</div>
          <div class="text-xs text-gray-500">{{ l.direccion || 'Sin dirección' }}</div>
          <div class="text-sm text-gray-700">Tel: {{ l.telefono || '—' }}</div>
        </li>
      </ul>
      <div *ngIf="!loading && labs.length === 0" class="text-sm text-gray-600">No hay laboratorios.</div>
    </div>
  `
})
export class LabsListComponent implements OnInit {
  private labsSvc = inject(LabsService);
  labs: Laboratorio[] = [];
  loading = false;

  ngOnInit(): void {
    this.loading = true;
    this.labsSvc.listAll().subscribe({
      next: (res) => { this.labs = res; this.loading = false; },
      error: (err) => { console.error(err); this.loading = false; }
    });
  }
}

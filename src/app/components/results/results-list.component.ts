import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultsService, ResultadoAnalisis } from '../../services/results.service';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-results-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="p-6 bg-white rounded-xl shadow">
      <h2 class="text-2xl font-semibold mb-4">📊 Resultados</h2>

      <div *ngIf="loading" class="text-sm text-gray-500">Cargando resultados...</div>
      <div *ngIf="!loading && resultados.length === 0" class="text-sm text-gray-600">No hay resultados registrados.</div>

      <ul *ngIf="!loading && resultados.length > 0" class="space-y-3">
        <li *ngFor="let r of resultados" class="p-4 border rounded-lg flex justify-between items-start">
          <div>
            <div class="font-semibold">{{ r.descripcion || 'Resultado' }}</div>
            <div class="text-xs text-gray-500">Fecha: {{ r.fecha || '—' }}</div>
            <div class="text-sm text-gray-700">Valor: {{ r.valor || '—' }}</div>
          </div>
          <div class="text-right">
            <a [routerLink]="['/results', r.id]" class="text-blue-600 hover:underline">Ver</a>
          </div>
        </li>
      </ul>
    </div>
  `
})
export class ResultsListComponent implements OnInit {
  private resultsSvc = inject(ResultsService);
  private auth = inject(AuthService);

  resultados: ResultadoAnalisis[] = [];
  loading = false;

  ngOnInit(): void {
    const user = this.auth.currentUser ? this.auth.currentUser() : null;
    const userId = user?.idUsuario ?? null;

    if (!userId) {
      this.resultados = [];
      return;
    }

    this.loading = true;
    this.resultsSvc.getByUser(userId).subscribe({
      next: (res) => {
        this.resultados = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al obtener resultados:', err);
        this.loading = false;
      }
    });
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Laboratorio {
  id?: number;
  nombre?: string;
  direccion?: string;
  telefono?: string;
}

export interface TipoAnalisis {
  id?: number;
  nombre?: string;
  descripcion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LabsService {
  private base = 'http://localhost:9090/api/labs';

  constructor(private http: HttpClient) {}

  listAll(): Observable<Laboratorio[]> {
    return this.http.get<Laboratorio[]>(`${this.base}/laboratories`);
  }

  create(lab: Laboratorio) {
    return this.http.post<Laboratorio>(`${this.base}/laboratories`, lab);
  }

  update(id: number, lab: Laboratorio) {
    return this.http.put<Laboratorio>(`${this.base}/laboratories/${id}`, lab);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/laboratories/${id}`);
  }

  listAnalysis(): Observable<TipoAnalisis[]> {
    return this.http.get<TipoAnalisis[]>(`${this.base}/analysis`);
  }

  assignAnalysis(labId: number, analisisId: number) {
    return this.http.post(`${this.base}/laboratories/${labId}/analysis/${analisisId}`, {});
  }
}

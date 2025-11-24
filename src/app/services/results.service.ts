import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ResultadoAnalisis {
  id?: number;
  fecha?: string;
  descripcion?: string;
  valor?: string;
  usuarioId?: number; // idUsuario
  laboratorioId?: number;
  // ajusta campos según tu modelo Java si es necesario
}

@Injectable({
  providedIn: 'root'
})
export class ResultsService {
  private base = 'http://localhost:9090/api/results';

  constructor(private http: HttpClient) {}

  getByUser(userId: number): Observable<ResultadoAnalisis[]> {
    return this.http.get<ResultadoAnalisis[]>(`${this.base}/user/${userId}`);
  }

  getById(id: number) {
    return this.http.get<ResultadoAnalisis>(`${this.base}/${id}`);
  }

  create(resultado: ResultadoAnalisis) {
    return this.http.post<ResultadoAnalisis>(`${this.base}/register`, resultado);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}

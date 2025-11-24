import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserDto {
  idUsuario?: number;
  nombreCompleto: string;
  email: string;
  nombreRol: string; // usado para crear/editar

  // añadido para soportar lo que llega desde backend y en el template
  rol?: {
    idRol: number;
    nombre: string;
    descripcion?: string;
  };

  contrasena?: string; // solo para creación
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private base = 'http://localhost:9090/api/auth';

  constructor(private http: HttpClient) {}

  listAll(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(`${this.base}/users`);
  }

  create(user: UserDto) {
    return this.http.post<UserDto>(`${this.base}/register`, user);
  }

  update(id: number, user: UserDto) {
    return this.http.put<UserDto>(`${this.base}/users/${id}`, user);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/users/${id}`);
  }
}

import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

// Definición de interfaces para la comunicación con el Backend (MS-AUTH)
interface Usuario {
    idUsuario: number;
    nombreCompleto: string;
    email: string;
    rol: { nombre: string };
}

interface LoginData {
    email: string;
    contrasena: string;
}

interface RegisterData extends LoginData {
    nombreCompleto: string;
    nombreRol: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:9090/api/auth'; 


  
  private readonly _isAuthenticated = signal<boolean>(false);
  
  // Datos del usuario logueado
  private readonly _currentUser = signal<Usuario | null>(null);

  // Propiedades públicas y de solo lectura 
  isAuthenticated = computed(() => this._isAuthenticated());
  currentUser = computed(() => this._currentUser());
  currentRole = computed(() => this._currentUser()?.rol.nombre);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    console.log("AuthService inicializado. Estado: " + this.isAuthenticated());
  }

  
  /**
   * @param data Credenciales (email, contrasena)
   * @returns Observable con los datos del usuario o un error.
   */
  login(data: LoginData): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/login`, data).pipe(
      tap(user => {
        //Actualiza el estado al tener éxito
        this._isAuthenticated.set(true);
        this._currentUser.set(user);
        
        //Navega al dashboard
        this.router.navigate(['/dashboard']);
      }),
      catchError(this.handleError) 
    );
  }

  /**
   * @param data Datos de registro (nombreCompleto, email, contrasena, nombreRol)
   * @returns Observable con el nuevo usuario creado.
   */
  register(data: RegisterData): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/register`, data).pipe(
      tap(() => {
        console.log('Registro exitoso. Redirigiendo a login.');
        this.router.navigate(['/login']);
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Cierra la sesión del usuario.
   */
  logout(): void {
    this._isAuthenticated.set(false);
    this._currentUser.set(null);
    this.router.navigate(['/login']);
    console.log("Sesión cerrada.");
  }

  /**
   * Manejo centralizado de errores HTTP.
   */
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ha ocurrido un error desconocido.';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      console.error(
        `Código de error del Backend: ${error.status}, ` +
        `Cuerpo del error: ${error.error}`
      );
      // Extraer mensaje del cuerpo si está disponible
      if (typeof error.error === 'string') {
          errorMessage = error.error;
      } else if (error.error && error.error.message) {
          errorMessage = error.error.message;
      } else {
          errorMessage = `Error ${error.status}: No se pudo comunicar con el servidor de autenticación.`;
      }
    }
    return throwError(() => new Error(errorMessage));
  }
}
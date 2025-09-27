import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { LoginModel, LoginResponse, RegisterModel, RegisterResponse } from '../../model/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private registerUrl = 'http://localhost:3000/api/v1/users/signup';
  private loginUrl = 'http://localhost:3000/api/v1/users/login';

  constructor(private http: HttpClient) {}

  // Register request
  register(data: RegisterModel): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(this.registerUrl, data).pipe(
      catchError((err: HttpErrorResponse) => {
        let message = 'Something went wrong. Please try again.';
        const status = err.error.status ?? 'error';
        if (err.error?.message) message = err.error.message;
        return of({
          status,
          message,
        } as RegisterResponse);
      })
    );
  }

  // Login request
  login(data: LoginModel): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.loginUrl, data).pipe(
      catchError((err: HttpErrorResponse) => {
        let message = 'Something went wrong. Please try again.';
        const status = err.error.status ?? 'error';
        if (err.error?.message) message = err.error.message;
        return of({
          status,
          message,
        } as LoginResponse);
      })
    );
  }
}

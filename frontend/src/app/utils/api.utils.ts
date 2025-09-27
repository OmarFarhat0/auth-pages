import { HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ErrorResponse } from '../model/auth';

export function handleErrorApi(err: HttpErrorResponse): Observable<ErrorResponse> {
  let message = 'Something went wrong. Please try again.';
  const status = err.error?.status ?? 'error';
  if (err.error?.message) message = err.error.message;

  return of({
    status,
    message,
  } as ErrorResponse);
}

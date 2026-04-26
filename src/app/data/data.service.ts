import { Injectable } from '@angular/core';
import { BehaviorSubject, of, switchMap, delay, tap, catchError } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataSubject = new BehaviorSubject<User[] | null>(null);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  data$ = this.dataSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();
  error$ = this.errorSubject.asObservable();

  loadUsers(): void {
    if (this.dataSubject.getValue() !== null) {
      return;
    }

    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    of<User[]>([
      { id: 1, name: 'გიორგი', email: 'giorgi@example.com' },
      { id: 2, name: 'მარიამი', email: 'mariam@example.com' },
      { id: 3, name: 'ნინო', email: 'nino@example.com' },
    ]).pipe(
      delay(1500),
      tap(users => {
        this.dataSubject.next(users);
        this.loadingSubject.next(false);
      }),
      catchError(err => {
        this.errorSubject.next('მონაცემების ჩატვირთვა ვერ მოხერხდა');
        this.loadingSubject.next(false);
        return of(null);
      })
    ).subscribe();
  }

  clearCache(): void {
    this.dataSubject.next(null);
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:3000/api';
  private currentUserSubject = new BehaviorSubject<any>(JSON.parse(localStorage.getItem('currentUser') || 'null'));
  
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  public get currentUserValue() {
    return this.currentUserSubject.value;
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        if (response && response.token) {
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  // Uses simulated network latency
  getUserRecords(userId: string, delayMs: number = 1500): Observable<string[]> {
    return this.http.get<{ records: string[] }>(`${this.apiUrl}/users/${userId}/records?delay=${delayMs}`)
      .pipe(map(res => res.records));
  }

  // Admin Only Endpoint
  getAllUsers(delayMs: number = 1500): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/users?delay=${delayMs}`);
  }
}
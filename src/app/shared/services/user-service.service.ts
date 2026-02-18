import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { user, post } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class UserService{

  private apiUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<user[]> {
    return this.http.get<user[]>(`${this.apiUrl}/users`);
  }

  getUserById(id: number): Observable<user> {
    return this.http.get<user>(`${this.apiUrl}/users/${id}`);
  }

  getUserPosts(id: number): Observable<post> {
    return this.http.get<post>(`${this.apiUrl}/users/${id}/posts`);
  }

  getAllPosts(): Observable<post> {
    return this.http.get<post>(`${this.apiUrl}/posts`);
  }
}

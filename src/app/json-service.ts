import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jsonData } from '../model';

@Injectable({
  providedIn: 'root',
})
export class JsonService {

  ApiUrl = 'http://localhost:3000';
  http = inject(HttpClient);

  // GET ALL USERS
  getUsers() {
    return this.http.get<jsonData[]>(`${this.ApiUrl}/users`);
  }

  // ADD USER
  addUser(user: jsonData) {
    return this.http.post<jsonData>(
      `${this.ApiUrl}/users`,
      user
    );
  }

  // UPDATE FULL USER (PUT)
  updateUser(user: jsonData) {
    return this.http.put<jsonData>(
      `${this.ApiUrl}/users/${user.id}`,
      user
    );
  }

  // PATCH ONLY STATUS
  patchUserStatus(id: number, isActive: boolean) {
    return this.http.patch<jsonData>(
      `${this.ApiUrl}/users/${id}`,
      { isActive }
    );
  }
}
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const API_URL='http://localhost:5000/users';
@Injectable({
  providedIn: 'root',
})
export class User {
  constructor(private http: HttpClient){}
  getUsers() : Observable<any>{
    return this.http.get(API_URL);
  }
  addUser(user:any) : Observable<any>{
    return this.http.post(`${API_URL}/add`,user);
  }

  updateUser(id:string,user:any) : Observable<any>{
    return this.http.put(`${API_URL}/update/${id}`,user);
  }

  deleteUser(id:string) : Observable<any>{
    return this.http.delete(`${API_URL}/delete/${id}`);
  }
}

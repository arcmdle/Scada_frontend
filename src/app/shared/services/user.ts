import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { User as UserModel } from '../../shared/models/User';


@Injectable({
  providedIn: 'root'
})
export class User {
  private readonly BASE_URL = 'http://localhost:3000/api/v1/';
  private readonly http = inject(HttpClient);
    
  
  private readonly defaultUser : UserModel = {
    fullName: '',
    email: '',
    avatarUrl: 'assets/guest-img.png',
    loggedIn: false,
    phone: '',
    password: '',
    description: ''
  };
  
  currentUser = signal<UserModel>(this.defaultUser);

    fetchCurrentUser():void {
    this.http.get<UserModel>(this.BASE_URL + 'user/me', { withCredentials: true }).subscribe({
      next: user => this.currentUser.set({...user,loggedIn:true }),
      error: () => this.currentUser.set(this.defaultUser)
    });
  }

   resetUser(): void {
    this.currentUser.set(this.defaultUser);
  }



}

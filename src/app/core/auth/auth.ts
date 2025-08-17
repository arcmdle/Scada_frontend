import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { User as UserModel } from '../../shared/models/User';
import { User } from '../../shared/services/user';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private  readonly BASE_URL_PATH = 'http://localhost:3000/api/v1/'
  private readonly http = inject(HttpClient);
  private readonly userService = inject(User);
  private readonly router = inject(Router);
  
  login(email:string,password:string):Observable<UserModel>
  {
    return this.http.post<UserModel>(this.BASE_URL_PATH + 'auth/login',
      {email , password},
      {withCredentials:true});
  }
   logout(): void {
  this.http.post(this.BASE_URL_PATH + 'auth/logout', {}, { withCredentials: true }).subscribe(() => {
  this.userService.resetUser(); // señal por defecto
  this.router.navigate(['/login'], { queryParams: { message: 'logout_success' } });
});
  }
  }
  
  


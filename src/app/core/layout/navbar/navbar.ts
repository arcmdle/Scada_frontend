import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../../shared/services/user';
import { Auth } from '../../auth/auth';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  private readonly userService=inject(User);
  private readonly authService = inject(Auth);

  

  readonly user = this.userService.currentUser;



  logout() {
    this.authService.logout();
  }
}

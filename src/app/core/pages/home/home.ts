import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../../shared/services/user';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private readonly userService = inject(User)


  user = this.userService.currentUser;



}

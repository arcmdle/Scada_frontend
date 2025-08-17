import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User as UserService } from './shared/services/user';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
constructor (private userService : UserService ) {
} 
ngOnInit() {
  this.userService.fetchCurrentUser();
  };
}



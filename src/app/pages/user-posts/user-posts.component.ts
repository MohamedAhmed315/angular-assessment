import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Button } from 'primeng/button';

@Component({
  selector: 'app-user-posts',
  imports: [RouterLink, Button],
  templateUrl: './user-posts.component.html',
  styleUrl: './user-posts.component.scss'
})
export class UserPostsComponent {

}

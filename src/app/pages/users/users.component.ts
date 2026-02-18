import { Component } from '@angular/core';
import { UserCardComponent } from '../../shared/componnets/user-card/user-card.component';
import { user } from '../../shared/models/models';
import { CommonModule } from '@angular/common';
import { UserService } from '../../shared/services/user-service.service';

@Component({
  selector: 'app-users',
  imports: [UserCardComponent, CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  userList: user[] = [
    {
      id: 1,
      userName: 'user 1',
      email: 'user1@email.com',
      companyName: 'company name 1'
    },

    {
      id: 2,
      userName: 'user 2',
      email: 'user2@email.com',
      companyName: 'company name 2'
    }
  ];

  constructor(private userService: UserService) { }

  ngOnInit() {    
    this.userService.getAllUsers().pipe(
      
    ).subscribe({
      next: (data) => {
        console.log(data);
        this.userList = data;
        console.log(this.userList);
        
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}

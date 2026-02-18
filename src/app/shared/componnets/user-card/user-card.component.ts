import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RouterLink } from "@angular/router";
import { user } from '../../models/models';

@Component({
  selector: 'app-user-card',
  imports: [CardModule, ButtonModule, RouterLink],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss'
})
export class UserCardComponent {
  @Input() user: user = {
    id: 0,
    userName: '',
    email: '',
    companyName: ''
  };

  constructor() { }
}

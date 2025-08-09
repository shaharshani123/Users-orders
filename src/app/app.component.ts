import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserOrdersComponent } from "./features/user-orders/user-orders.component";
import { Store } from '@ngrx/store';
import * as UserActions from './state/users/users.actions';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [UserOrdersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent {
  title = 'Users-orders';
  constructor(private store:Store){}
  ngOnInit() {
    this.store.dispatch(UserActions.loadUsers()); 
  }
}

import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, Signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUser } from '../../state/users/users.actions';
import { Observable } from 'rxjs';
import { AppState } from '../../state/app.state';
import { UserNameComponent } from './user-name/user-name.component';
import { UserTotalComponent } from './user-total/user-total.component';
import { CommonModule } from '@angular/common';
import * as UsersActions from '../../state/users/users.actions';
import { selectAllUsers, selectSelectedUserId,  } from '../../state/users/users.selectors';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { Order } from '../../models/order';
import { selectOrdersForSelectedUser, selectUserNameAndTotal,  } from '../../state/orders/orders.selectors';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [UserNameComponent,UserTotalComponent,CommonModule,FormsModule],
  templateUrl: './user-orders.component.html',
  styleUrl: './user-orders.component.scss',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class UserOrdersComponent implements OnInit{

  public users$!: Observable<User[]>;
  public orders$!: Observable<Order[]>;
  public selectedUserId$!: Observable<number | null>;
  public userSummary$!: Observable<{ name: string; total: number } | null>;
  public userForm: User = { id: 0, name: '' };
  public addUser :boolean =false;
  public showList :boolean =false;
  public activePanel :string='';

  constructor(private store: Store<AppState>) {
  }

  ngOnInit(): void {
    this.users$ = this.store.select(selectAllUsers);
    this.userSummary$ = this.store.select(selectUserNameAndTotal);
    this.orders$ = this.store.select(selectOrdersForSelectedUser);
    this.selectedUserId$= this.store.select(selectSelectedUserId);
  }

  public selectUser(id: number) {
    this.store.dispatch(UsersActions.selectUser({ userId: id }));

  }

  public saveUser() :void{
    if (this.userForm.name.trim()) {
      this.store.dispatch(UsersActions.addOrUpdateUser({ user: this.userForm }));
      this.resetForm();
    }
  }

  public editUser(user: User) :void{
    this.userForm = { ...user }; 
    if (!this.addUser){
      this.addUser=true;
      this.activePanel ='add';
    }
  }

  public deleteUser(id: number):void {
    this.store.dispatch(UsersActions.removeUser({ userId: id }));
  }

  public resetForm():void {
    this.userForm = { id: 0, name: '' };
  }

  public openUsersMng():void{
    this.addUser = !this.addUser;
    if (this.addUser) {
      this.showList = false; 
      this.activePanel ='add';
    }else{
      this.activePanel ='';
    }
  }
  
  public toggleList():void{
    this.showList = !this.showList;
    if (this.showList) {
      this.addUser = false; 
      this.activePanel ='list';
    }else{
      this.activePanel ='';
    }
  }

 
}

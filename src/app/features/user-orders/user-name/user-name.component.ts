import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectSelectedUser } from '../../../state/users/users.selectors';
import { Observable } from 'rxjs';
import { User } from '../../../models/user';

@Component({
  selector: 'app-user-name',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-name.component.html',
  styleUrl: './user-name.component.scss',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class UserNameComponent {
  public user$: Observable<User | null | undefined>;
  constructor(private store: Store) {
    this.user$ = this.store.select(selectSelectedUser);
  }
}

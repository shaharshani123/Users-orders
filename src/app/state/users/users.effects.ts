import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UsersService } from '../../core/services/users.service';
import * as UserActions from './users.actions';
import { catchError, map, of, switchMap } from 'rxjs';

@Injectable()
export class UserEffects {
  constructor(
    private actions$: Actions,
    private userService: UsersService
  ) {}

//Using switchMap ensures the requirements of section 6 
 loadUsers$ = createEffect(() =>
  this.actions$.pipe(
    ofType(UserActions.loadUsers),
    switchMap(() => {
      console.log('loadUsers effect triggered ✅'); 
      return this.userService.getUsers().pipe(
        map(users => {
          console.log('users loaded:', users); 
          return UserActions.loadUsersSuccess({ users });
        }),
        catchError(error => of(UserActions.loadUsersFailure({ error })))
      );
    })
  )
 );

  
}

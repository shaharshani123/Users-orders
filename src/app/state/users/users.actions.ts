
import { createAction, props } from '@ngrx/store';
import { User } from '../../models/user';

export const loadUsers = createAction('[Users] Load Users');

export const loadUsersSuccess = createAction(
  '[Users] Load Users Success',
  props<{ users: User[] }>()
);

export const loadUsersFailure = createAction(
  '[Users] Load Users Failure',
  props<{ error: any }>()
);


export const selectUser = createAction(
  '[Users] Select User',
  props<{ userId: number }>()
);

export const addOrUpdateUser = createAction(
  '[Users] Add or Update User',
  props<{ user: User }>()
);

export const removeUser = createAction(
  '[Users] Remove User',
  props<{ userId: number }>()
);

export const upsertUsers = createAction(
  '[Users] Upsert Users List',
  props<{ users: User[] }>()
);



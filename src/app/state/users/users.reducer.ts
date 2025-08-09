
import { createReducer, on } from '@ngrx/store';
import { User } from '../../models/user';
import { Order } from '../../models/order';
import * as UserActions from './users.actions';
import { EntityState, createEntityAdapter } from '@ngrx/entity';

export interface UsersState extends EntityState<User> {
  selectedUserId: number | null;
  orders: Order[];
}
export const userAdapter = createEntityAdapter<User>();

export const initialState: UsersState = userAdapter.getInitialState({
  selectedUserId: null,
  orders: []
});

export const usersReducer = createReducer(
  initialState,
  on(UserActions.addOrUpdateUser, (state, { user }) =>
    userAdapter.upsertOne(user, state)
  ),

  on(UserActions.removeUser, (state, { userId }) =>
    userAdapter.removeOne(userId, state)
  ),

  on(UserActions.upsertUsers, (state, { users }) =>
    userAdapter.upsertMany(users, state)
  ),

  on(UserActions.loadUsersSuccess, (state, { users }) =>
    userAdapter.setAll(users, state)
  ),
  on(UserActions.selectUser, (state, { userId }) => ({
    ...state,
    selectedUserId: userId
  })),

);


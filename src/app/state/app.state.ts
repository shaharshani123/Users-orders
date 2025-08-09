import { ActionReducerMap } from '@ngrx/store';
import * as fromUser from './users/users.reducer';
import { usersReducer, UsersState } from './users/users.reducer';
import { ordersReducer, OrdersState } from './orders/orders.reducer';

export interface AppState {
  users: UsersState;
  orders:OrdersState;
}

export const appReducers: ActionReducerMap<AppState> = {
    users: usersReducer,
    orders: ordersReducer
};

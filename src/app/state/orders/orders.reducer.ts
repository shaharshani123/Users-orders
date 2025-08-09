
import { createReducer, on } from '@ngrx/store';
import { Order } from '../../models/order';
import * as OrdersActions from './orders.actions';
import { EntityState, createEntityAdapter } from '@ngrx/entity';

export interface OrdersState extends EntityState<Order> {
  selectedUserId: number | null;
  orders: Order[];  
}
export const userAdapter = createEntityAdapter<Order>();

export const initialState: OrdersState = userAdapter.getInitialState({
  selectedUserId: null,
  orders: []
});

export const ordersReducer = createReducer(
  initialState,
  on(OrdersActions.loadOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders
  }))
);


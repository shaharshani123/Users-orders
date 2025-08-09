
import { createAction, props } from '@ngrx/store';
import { Order } from '../../models/order';

export const loadOrders = createAction(
  '[Orders] Load Orders',
  props<{ userId: number }>() 
);

export const loadOrdersSuccess = createAction(
  '[Orders] Load Orders Success',
  props<{ orders: Order[] }>()
);

export const loadOrdersFailure = createAction(
  '[Orders] Load Orders Failure',
  props<{ error: any }>()
);

export const addOrder = createAction(
  '[Orders] Add Order',
  props<{ order: Order }>()
);

export const updateOrder = createAction(
  '[Orders] Update Order',
  props<{ order: Order }>()
);

export const deleteOrder = createAction(
  '[Orders] Delete Order',
  props<{ orderId: number }>()
);

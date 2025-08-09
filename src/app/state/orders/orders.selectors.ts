
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState } from './orders.reducer';
import { selectSelectedUser, selectSelectedUserId } from '../users/users.selectors';

export const selectOrdersState = createFeatureSelector<OrdersState>('orders');

export const selectAllOrders = createSelector(
  selectOrdersState,
  (state) => state.orders
);

export const selectOrdersForSelectedUser = createSelector(
  selectAllOrders,
  selectSelectedUserId,
  (orders, userId) => userId ? orders.filter(o => o.userId === userId) : []
);

export const selectSelectedUserOrderSummary = createSelector(
  selectOrdersForSelectedUser,
  (orders) => ({
    total: orders.reduce((acc, order) => acc + order.total, 0),
  })
);

export const selectUserNameAndTotal = createSelector(
  selectSelectedUser,
  selectAllOrders,
  (user, orders) => {
    if (!user) return null;

    const userOrders = orders.filter(order => order.userId === user.id);
    const total = userOrders.reduce((sum, order) => sum + order.total, 0);

    return {
      name: user.name,
      total
    };
  }
);

import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as UsersActions from '../users/users.actions';
import * as OrdersActions from './orders.actions';
import { catchError, map, mergeMap, of } from 'rxjs';
import { OrdersService } from '../../core/services/orders.service';

@Injectable()
export class OrdersEffects {
  constructor(
    private actions$: Actions,
    private ordersService:OrdersService
  ) {}


 
 loadOrders$ = createEffect(() =>
  this.actions$.pipe(
    ofType(UsersActions.selectUser),
    mergeMap(action =>
      this.ordersService.getOrdersByUserId(action.userId).pipe(
        map(orders => OrdersActions.loadOrdersSuccess({ orders })),
        catchError(error => of(OrdersActions.loadOrdersFailure({ error })))
      )
    )
  )
);
  
}

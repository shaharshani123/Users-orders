import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Order } from '../../models/order';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {


  private orders: Order[] = [
    { id: 1, userId: 101, total: 120 },
    { id: 2, userId: 202, total: 80 },
    { id: 3, userId: 303, total: 200 },
    { id: 4, userId: 101, total: 50 },
    { id: 5, userId: 404, total: 300 },
    { id: 6, userId: 505, total: 150 },
    { id: 7, userId: 606, total: 90 },
    { id: 8, userId: 707, total: 110 },
    { id: 9, userId: 808, total: 40 },
    { id: 10, userId: 202, total: 75 },
    { id: 11, userId: 909, total: 75 },
    { id: 12, userId: 909, total: 75 },
    { id: 13, userId: 202, total: 90 },
    { id: 14, userId: 606, total: 90 },
    { id: 15, userId: 101, total: 120 },

  ];

  constructor() { }


  getOrdersByUserId(userId: number): Observable<Order[]> {
    const filtered = this.orders.filter(order => order.userId === userId);
    return of(filtered);
  }

}

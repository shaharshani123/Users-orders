import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectSelectedUserOrderSummary } from '../../../state/orders/orders.selectors';

@Component({
  selector: 'app-user-total',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-total.component.html',
  styleUrl: './user-total.component.scss',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class UserTotalComponent implements OnInit{
  
  public ordersForUser$ = this.store.select(selectSelectedUserOrderSummary);

  constructor(private store: Store) {}
  ngOnInit(): void {
    //console.log(this.summary$);
  }
}

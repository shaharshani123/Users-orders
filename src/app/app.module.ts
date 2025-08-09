import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { HttpClientModule } from '@angular/common/http';
import { usersReducer } from './state/users/users.reducer';
import { ordersReducer } from './state/orders/orders.reducer';

@NgModule({
  declarations: [
  

  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    StoreModule.forRoot({ users: usersReducer,orders:ordersReducer }),
    StoreDevtoolsModule.instrument({ maxAge: 25 })
  ],
  providers: [],
  bootstrap: []
})
export class AppModule {}

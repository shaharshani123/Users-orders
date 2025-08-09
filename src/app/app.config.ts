import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { usersReducer } from './state/users/users.reducer';
import { ordersReducer } from './state/orders/orders.reducer';
import { UserEffects } from './state/users/users.effects';
import { OrdersEffects } from './state/orders/orders.effects'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideStore(), 
    provideState('users', usersReducer),
    provideState('orders', ordersReducer),
    provideEffects(UserEffects, OrdersEffects), 
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    provideRouter(routes),
    provideClientHydration(),
  ],
};

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../../models/user';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private users: User[] = [
    { id: 101, name: 'Gali' },
    { id: 202, name: 'Shahar' },
    { id: 303, name: 'Charlie' },
    { id: 404, name: 'Diana' },
    { id: 505, name: 'Ethan' },
    { id: 606, name: 'Fiona' },
    { id: 707, name: 'George' },
    { id: 808, name: 'Hannah' },
    { id: 909, name: 'Ian' },
    { id: 1001, name: 'Julia' },
  ];

  constructor() { }

  getUsers(): Observable<User[]> {
    return of(this.users);
  }

}

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FENConverter } from 'src/app/chess-logic/FENConverter';

@Injectable({
  providedIn: 'root'
})
export class ChessBoardService {
// ==============================
// Design Pattern: Mediator (via RxJS BehaviorSubject)
// ==============================
// The chessBoardState$ BehaviorSubject acts as a central hub for communication between components.
// Components subscribe to this observable instead of communicating directly with each other.

  public chessBoardState$ = new BehaviorSubject<string>(FENConverter.initalPosition);
}

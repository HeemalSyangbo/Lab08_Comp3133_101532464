import { Component, signal } from '@angular/core';
import { Heroes } from './heroes/heroes';
import { InputFormat } from './input-format';

@Component({
  selector: 'app-root',
  imports: [Heroes, InputFormat],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Lab08_101532464');
}
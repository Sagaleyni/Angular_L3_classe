import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Reactive } from "./reactive/reactive";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Reactive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Reactive');
}

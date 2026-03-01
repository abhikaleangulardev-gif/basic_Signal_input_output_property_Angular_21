import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Parent } from "./component/parent/parent";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('signal-input-output-property');
}

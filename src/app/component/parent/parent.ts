import { Component, Signal, signal, WritableSignal } from '@angular/core';
import { Child } from "./child/child";

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  myChildPatientName: WritableSignal<any> = signal<any>('');
  myFullname: WritableSignal<string> = signal<string>('Meena Shanker Pandit');

  onGettingChildCompPatientName(name: any) {
    this.myChildPatientName.set(name);
  }
}

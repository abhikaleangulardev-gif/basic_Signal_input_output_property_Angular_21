import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  myParentFullName = input<string>();

  myPatientName = output<string>();

  onClick() {
    this.myPatientName.emit('Darshana jain')
    this.myPatientName.subscribe((name: any) => console.log('Patient name child component >>>>', name));
  }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  imports: [FormsModule,CommonModule],
  selector: 'app-two-way-binding',
  styleUrl: './two-way-binding.scss',
  templateUrl: './two-way-binding.html',
})
export class TwoWayBinding {
  title="Two Way Binding";
  message="";

  price = 1234.5;
  percent = 0.3456;
  today = new Date();

  changeValue() {

  }

}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { History } from './history/history';

@Component({
  imports: [FormsModule, History],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  num1: number = 0;
  operator: string = "+";
  num2: number = 0;
  results: string[] = [];

  calculate(){
    if (this.num1 == null || this.num2 == null) {
      return;
    }

    let result: number;

    if (this.operator === "+") {
      result = this.num1 + this.num2;
    } else if (this.operator === "-") {
      result = this.num1 - this.num2;
    } else if (this.operator === "*") {
      result = this.num1 * this.num2;
    } else if (this.operator === "/") {
      result = this.num1 / this.num2;
    } else {
      return;
    }

    this.results = [...this.results, `${this.num1} ${this.operator} ${this.num2} = ${result}`];
  }
}

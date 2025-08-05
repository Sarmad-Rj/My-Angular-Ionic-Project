import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-try2',
  templateUrl: './try2.page.html',
  styleUrls: ['./try2.page.scss'],
})
export class Try2Page implements OnInit {
  constructor() {}
  ngOnInit() {}
  currentNumber = '0';
  firstOperand: number = 0;
  operator: string = '';
  waitForSecondNumber = false;

  public getNumber(v: string) {
    console.log(v);
    if (this.waitForSecondNumber) {
      this.currentNumber = v;
      this.waitForSecondNumber = false;
    } else {
      this.currentNumber === '0'
        ? (this.currentNumber = v)
        : (this.currentNumber += v);
    }
  }

  getDecimal() {
    if (!this.currentNumber.includes('.')) {
      this.currentNumber += '.';
    }
  }

  private doCalculation(op: any, secondOp: any) {
    switch (op) {
      case '+':
        return (this.firstOperand += secondOp);
      case '-':
        return (this.firstOperand -= secondOp);
      case '*':
        return (this.firstOperand *= secondOp);
      case '/':
        return (this.firstOperand /= secondOp);
      case '=':
        return secondOp;
    }
  }

  public getOperation(op: string) {
    if (op === '=') {
      this.currentNumber = this.doCalculation(
        this.operator,
        Number(this.currentNumber)
      ).toString();
      this.firstOperand = 0; // Resetting for the next calculation
      this.operator = ''; // Resetting for the next calculation
    } else {
      if (this.firstOperand === 0) {
        this.firstOperand = Number(this.currentNumber);
      } else if (this.operator) {
        this.currentNumber = this.doCalculation(
          this.operator,
          Number(this.currentNumber)
        ).toString();
      }
      this.operator = op;
      this.waitForSecondNumber = true;
    }
  }

  public clear() {
    this.currentNumber = '0';
    this.firstOperand = 0;
    this.operator = '';
    this.waitForSecondNumber = false;
  }
}

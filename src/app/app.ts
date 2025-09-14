import {Component, signal} from '@angular/core';
import {MyHeader} from './my-header/my-header';
import {NgOptimizedImage} from '@angular/common';
import {MyFooter} from './my-footer/my-footer';
import {RollData} from './roll-data';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [MyHeader, NgOptimizedImage, MyFooter, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  numberOfDices: number = 5;
  rollData: RollData = this.getRollData(this.numberOfDices);

  private getRandomDiceValue(): number {
    return Math.floor((Math.random() * 6) + 1);
  }

  private getRollData(numberOfDice: number): RollData {
    const values: number[] = [];
    let total: number = 0;
    for (let i: number = 0; i < numberOfDice; i++) {
      let diceValue: number = this.getRandomDiceValue();
      values.push(diceValue);
      total += diceValue;
    }
    return {
      numberOfDice,
      values,
      total
    }
  }

  onRollDice(): void {
    this.rollData = this.getRollData(this.numberOfDices);
  }

}

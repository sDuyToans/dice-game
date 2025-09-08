import {Component, signal} from '@angular/core';
import {MyHeader} from './my-header/my-header';
import {NgOptimizedImage} from '@angular/common';
import {MyFooter} from './my-footer/my-footer';

@Component({
  selector: 'app-root',
  imports: [MyHeader, NgOptimizedImage, MyFooter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}

import { Component } from '@angular/core';
import { Statistics } from '../statistics/statistics';

@Component({
  selector: 'app-home',
  imports: [Statistics],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}

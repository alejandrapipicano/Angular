import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {Ejertarjeta} from './ejertarjeta/ejertarjeta'; 

@Component({
  selector: 'app-root',
  imports: [Ejertarjeta],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}

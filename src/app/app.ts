import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  mostrarNav = true;
  constructor(public router: Router) {
    this.router.events.subscribe(() => {
      this.mostrarNav =
        this.router.url !== '/login' &&
        this.router.url !== '/registro';
    });
  }
}
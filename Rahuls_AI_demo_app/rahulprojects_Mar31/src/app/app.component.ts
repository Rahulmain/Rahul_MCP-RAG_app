import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'rahulprojects_Mar31';
  showButton = true;

  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      this.showButton = this.router.url === '/';
    });
  }
}

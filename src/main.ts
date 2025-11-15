import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import 'zone.js';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/routes';
import { appConfig } from './app/app.config';

@Component({
  selector: 'app-root',
  imports: [AppComponent],
  standalone: true,
  template: `
    <app-app>></app-app>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App, appConfig);

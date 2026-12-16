import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <app-navbar></app-navbar>
      <main class="flex-1 p-6 max-w-7xl w-full mx-auto">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {}

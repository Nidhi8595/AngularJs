import { Component, signal } from '@angular/core';
import { RouterOutlet , RouterLink, RouterLinkActive} from '@angular/router';
import {Navbar} from "./components/navbar/navbar";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Navbar],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('angularjs-project');
}

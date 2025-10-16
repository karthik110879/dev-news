import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Breadcrumb } from "./shared/breadcrumb/breadcrumb";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Breadcrumb],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('dev-news');

  currentSelection:string = '';

  ngOnInit(): void {
    this.currentSelection = 'home';
  }

}

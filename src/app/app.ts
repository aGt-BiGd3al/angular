import { Component, signal } from '@angular/core';
import { FooterComponent } from './component/footer/footer.component'

@Component({
  selector: 'app-root',
  imports: [FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}

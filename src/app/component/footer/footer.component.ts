import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-footer',
  standalone: true,  // ← Ajoutez cette ligne
  imports: [CommonModule], // ← Importez les modules nécessaires
  template: `
    <footer>
      <div class="container">
        <div class="footer-content">
          <!-- Votre contenu footer ici -->
           <h2> Berile </h2>
        </div>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent { }
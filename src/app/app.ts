import { Component } from '@angular/core';
import { SalutationComponent }                     // ← Nouveau
  from './salutation/salutation';         // ← Nouveau

@Component({
  selector:    'app-root',
  standalone:  true,
  imports:     [SalutationComponent],  // ← OBLIGATOIRE !
  templateUrl: './app.html',
  styleUrls:   ['./app.css']
})
export class AppComponent {
  titre       = 'Mon Application Angular 20';
  description = 'Ma première application Angular !';
  annee       = 2025;
  version     = 'Angular v20';
}
import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  styleUrls:   ['./profil.css']
})
export class ProfilComponent {
  nom:    string = 'Amanzou';
  prenom: string = 'Amal';
  email:  string = 'Amal.Amanzou@example.com';
  niveau: string = 'ILISI1';
}
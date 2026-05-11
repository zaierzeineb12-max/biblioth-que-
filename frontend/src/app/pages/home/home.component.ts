import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LivreService } from '../../services/livre.service';
import { CategorieService } from '../../services/categorie.service';
import { Livre, Categorie } from '../../models/livre.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  livres: Livre[] = [];
  categories: Categorie[] = [];
  totalLivres = 0;
  livresDisponibles = 0;

  constructor(
    private livreService: LivreService,
    private categorieService: CategorieService
  ) {}

  ngOnInit() {
    this.livreService.getLivres().subscribe(data => {
      this.livres = data.slice(0, 6);
      this.totalLivres = data.length;
      this.livresDisponibles = data.filter(l => l.disponible).length;
    });
    this.categorieService.getCategories().subscribe(data => {
      this.categories = data;
    });
  }

  getCategorieNom(livre: Livre): string {
  if (livre.categorie && typeof livre.categorie === 'object') {
    return livre.categorie.nom;
  }
  return 'Non classé';
}
}
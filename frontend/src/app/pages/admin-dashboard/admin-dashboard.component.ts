import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LivreService } from '../../services/livre.service';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  totalLivres = 0;
  livresDisponibles = 0;
  livresIndisponibles = 0;
  totalCategories = 0;
  dernierLivres: any[] = [];

  constructor(
    private livreService: LivreService,
    private categorieService: CategorieService
  ) {}

  ngOnInit() {
    this.livreService.getLivres().subscribe(data => {
      this.totalLivres = data.length;
      this.livresDisponibles = data.filter(l => l.disponible).length;
      this.livresIndisponibles = data.filter(l => !l.disponible).length;
      this.dernierLivres = data.slice(0, 5);
    });
    this.categorieService.getCategories().subscribe(data => {
      this.totalCategories = data.length;
    });
  }

  getCategorieNom(livre: any): string {
    if (livre.categorie && typeof livre.categorie === 'object') return livre.categorie.nom;
    return 'Non classé';
  }
}
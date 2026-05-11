import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { LivreService } from '../../services/livre.service';
import { CategorieService } from '../../services/categorie.service';
import { Livre, Categorie } from '../../models/livre.model';

@Component({
  selector: 'app-livres',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './livres.component.html',
  styleUrls: ['./livres.component.scss']
})
export class LivresComponent implements OnInit {
  livres: Livre[] = [];
  categories: Categorie[] = [];
  search = '';
  selectedCategorie = '';
  loading = true;

  constructor(
    private livreService: LivreService,
    private categorieService: CategorieService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['categorie']) this.selectedCategorie = params['categorie'];
      this.loadLivres();
    });
    this.categorieService.getCategories().subscribe(d => this.categories = d);
  }

  loadLivres() {
    this.loading = true;
    this.livreService.getLivres(this.search, this.selectedCategorie).subscribe(data => {
      this.livres = data;
      this.loading = false;
    });
  }

  onSearch() { this.loadLivres(); }
  onFilter() { this.loadLivres(); }
  resetFilters() { this.search = ''; this.selectedCategorie = ''; this.loadLivres(); }

  getCategorieNom(livre: Livre): string {
  if (livre.categorie && typeof livre.categorie === 'object') {
    return livre.categorie.nom;
  }
  return 'Non classé';
}
}
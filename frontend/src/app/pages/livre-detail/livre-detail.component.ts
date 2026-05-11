import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LivreService } from '../../services/livre.service';
import { Livre, Categorie } from '../../models/livre.model';

@Component({
  selector: 'app-livre-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './livre-detail.component.html',
  styleUrls: ['./livre-detail.component.scss']
})
export class LivreDetailComponent implements OnInit {
  livre: Livre | null = null;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private livreService: LivreService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.livreService.getLivreById(id).subscribe({
      next: (data) => { this.livre = data; this.loading = false; },
      error: () => { this.error = 'Livre non trouvé'; this.loading = false; }
    });
  }

  getCategorie(): Categorie | null {
    if (this.livre && typeof this.livre.categorie === 'object') return this.livre.categorie;
    return null;
  }
}
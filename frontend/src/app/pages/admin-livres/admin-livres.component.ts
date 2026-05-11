import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LivreService } from '../../services/livre.service';
import { CategorieService } from '../../services/categorie.service';
import { Livre, Categorie } from '../../models/livre.model';

@Component({
  selector: 'app-admin-livres',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-livres.component.html',
  styleUrls: ['./admin-livres.component.scss']
})
export class AdminLivresComponent implements OnInit {
  livres: Livre[] = [];
  categories: Categorie[] = [];
  livreForm!: FormGroup;
  isEditing = false;
  editId = '';
  showForm = false;
  loading = true;
  message = '';
  messageType = '';
  search = '';

  constructor(
    private livreService: LivreService,
    private categorieService: CategorieService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.loadLivres();
    this.categorieService.getCategories().subscribe(d => this.categories = d);
  }

  initForm() {
    this.livreForm = this.fb.group({
      titre: ['', Validators.required],
      auteur: ['', Validators.required],
      categorie: ['', Validators.required],
      description: [''],
      annee: [''],
      disponible: [true],
      image: ['']
    });
  }

  loadLivres() {
    this.loading = true;
    this.livreService.getLivres(this.search).subscribe(data => {
      this.livres = data;
      this.loading = false;
    });
  }

  openForm() {
    this.isEditing = false;
    this.editId = '';
    this.initForm();
    this.showForm = true;
  }

  editLivre(livre: Livre) {
    this.isEditing = true;
    this.editId = livre._id;
    this.showForm = true;
    const catId = typeof livre.categorie === 'object' ? livre.categorie._id : livre.categorie;
    this.livreForm.patchValue({
      titre: livre.titre,
      auteur: livre.auteur,
      categorie: catId,
      description: livre.description,
      annee: livre.annee,
      disponible: livre.disponible,
      image: livre.image
    });
  }

  submitForm() {
    if (this.livreForm.invalid) return;
    const data = this.livreForm.value;
    if (this.isEditing) {
      this.livreService.updateLivre(this.editId, data).subscribe({
        next: () => {
          this.showMessage('Livre modifié avec succès !', 'success');
          this.loadLivres();
          this.showForm = false;
        },
        error: () => this.showMessage('Erreur lors de la modification', 'error')
      });
    } else {
      this.livreService.createLivre(data).subscribe({
        next: () => {
          this.showMessage('Livre ajouté avec succès !', 'success');
          this.loadLivres();
          this.showForm = false;
        },
        error: () => this.showMessage('Erreur lors de l\'ajout', 'error')
      });
    }
  }

  deleteLivre(id: string, titre: string) {
    if (confirm(`Supprimer "${titre}" ?`)) {
      this.livreService.deleteLivre(id).subscribe({
        next: () => { this.showMessage('Livre supprimé !', 'success'); this.loadLivres(); },
        error: () => this.showMessage('Erreur suppression', 'error')
      });
    }
  }

  showMessage(msg: string, type: string) {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 3000);
  }

  getCategorieNom(livre: Livre): string {
    if (livre.categorie && typeof livre.categorie === 'object') return livre.categorie.nom;
    return 'Non classé';
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/livre.model';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-categories.component.html',
  styleUrls: ['./admin-categories.component.scss']
})
export class AdminCategoriesComponent implements OnInit {
  categories: Categorie[] = [];
  catForm!: FormGroup;
  isEditing = false;
  editId = '';
  showForm = false;
  message = '';
  messageType = '';

  constructor(private categorieService: CategorieService, private fb: FormBuilder) {}

  ngOnInit() {
    this.initForm();
    this.loadCategories();
  }

  initForm() {
    this.catForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['']
    });
  }

  loadCategories() {
    this.categorieService.getCategories().subscribe(d => this.categories = d);
  }

  openForm() {
    this.isEditing = false;
    this.editId = '';
    this.initForm();
    this.showForm = true;
  }

  editCat(cat: Categorie) {
    this.isEditing = true;
    this.editId = cat._id;
    this.showForm = true;
    this.catForm.patchValue({ nom: cat.nom, description: cat.description });
  }

  submitForm() {
    if (this.catForm.invalid) return;
    if (this.isEditing) {
      this.categorieService.updateCategorie(this.editId, this.catForm.value).subscribe({
        next: () => { this.showMessage('Catégorie modifiée !', 'success'); this.loadCategories(); this.showForm = false; },
        error: () => this.showMessage('Erreur modification', 'error')
      });
    } else {
      this.categorieService.createCategorie(this.catForm.value).subscribe({
        next: () => { this.showMessage('Catégorie ajoutée !', 'success'); this.loadCategories(); this.showForm = false; },
        error: () => this.showMessage('Erreur ajout', 'error')
      });
    }
  }

  deleteCat(id: string, nom: string) {
    if (confirm(`Supprimer la catégorie "${nom}" ?`)) {
      this.categorieService.deleteCategorie(id).subscribe({
        next: () => { this.showMessage('Catégorie supprimée !', 'success'); this.loadCategories(); },
        error: () => this.showMessage('Erreur suppression', 'error')
      });
    }
  }

  showMessage(msg: string, type: string) {
    this.message = msg; this.messageType = type;
    setTimeout(() => this.message = '', 3000);
  }
}
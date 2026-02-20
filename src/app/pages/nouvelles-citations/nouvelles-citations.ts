import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CitationService } from '../../services/citation-service';

@Component({
  selector: 'app-nouvelles-citations',
  standalone: false,
  templateUrl: './nouvelles-citations.html',
  styleUrl: './nouvelles-citations.scss',
})
export class NouvellesCitations {
  citationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private citationService: CitationService,
    private router: Router
  ) {
    this.citationForm = this.fb.group({
      texte: ['', [Validators.required, Validators.minLength(5)]],
      auteur: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  onSubmit(): void {
    if (this.citationForm.valid) {
      const newCitation = {
        id: 0, // sera générer par le service
        texte: this.citationForm.value.texte,
        auteur: this.citationForm.value.auteur,
        date: new Date(),
        estFavori: false,
        estPersonnelle: true
      };

      this.citationService.ajouterCitation(newCitation);
      this.citationForm.reset();
      this.router.navigate(['/profile']); // Redirect to profile to see the new quote
    }
  }
}

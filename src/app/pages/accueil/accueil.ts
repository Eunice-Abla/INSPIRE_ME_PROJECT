import { Component, OnInit } from '@angular/core';
import { CitationService } from '../../services/citation-service';
import { Citation } from '../../models/citation.model';

@Component({
  selector: 'app-accueil',
  standalone: false,
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil implements OnInit {
  currentCitation!: Citation;

  // Données pour la section "Notre Aventure"
  timelineEvents = [
    { year: '2024', title: "Naissance d'InspireMe", desc: "3 citations pour commencer" },
    { year: '2025', title: "La communauté grandit", desc: "50 âmes partagent leur sagesse" },
    { year: "Aujourd'hui", title: "L'impact", desc: "Des milliers d'inspirations partagées" }
  ];

  // Données pour la section "Témoignages"
  temoignages = [
    { text: "Grâce à cette citation, j'ai osé changer de vie.", author: "Marie" },
    { text: "Chaque matin, je lis une citation avant mes cours. Ça me donne la force.", author: "Thomas" },
    { text: "J'ai enfin écrit mes propres pensées. Merci pour cet espace.", author: "Sophie" }
  ];

  currentTestimonialIndex = 0;

  constructor(private citationService: CitationService) { }

  ngOnInit(): void {
    this.genererNouvelleCitation();
  }

  genererNouvelleCitation(): void {
    this.currentCitation = this.citationService.getRandomCitation();
  }

  onToggleFavori(id: number): void {
    this.citationService.toggleFavori(id);
    // Refresh to show updated favori status if needed, though object ref might handle it
    // But since getRandom returns a specific object, and toggle modifies it in the list...
    // simpler:
    if (this.currentCitation.id === id) {
      this.currentCitation.estFavori = !this.currentCitation.estFavori;
    }
  }

  // Méthodes pour le carrousel
  nextTestimonial(): void {
    this.currentTestimonialIndex = (this.currentTestimonialIndex + 1) % this.temoignages.length;
  }

  prevTestimonial(): void {
    this.currentTestimonialIndex = (this.currentTestimonialIndex - 1 + this.temoignages.length) % this.temoignages.length;
  }
}

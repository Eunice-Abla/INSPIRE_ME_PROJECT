import { Injectable } from '@angular/core';
import { Citation } from '../models/citation.model';

@Injectable({
  providedIn: 'root',
})
export class CitationService {
  private readonly STORAGE_KEY = 'inspire_me_citations';

  // 1. Liste PRÉDÉFINIE de citations (en français)
  private citationsParDefaut: Citation[] = [
    {
      id: 1,
      texte: "La vie est un mystère qu'il faut vivre, et non un problème à résoudre.",
      auteur: "Gandhi",
      date: new Date(),
      estFavori: false,
      estPersonnelle: false
    },
    {
      id: 2,
      texte: "Le seul véritable voyage est celui du regard.",
      auteur: "Marcel Proust",
      date: new Date(),
      estFavori: false,
      estPersonnelle: false
    },
    {
      id: 3,
      texte: "Fais de ta vie un rêve, et d'un rêve, une réalité.",
      auteur: "Antoine de Saint-Exupéry",
      date: new Date(),
      estFavori: false,
      estPersonnelle: false
    },
    {
      id: 4,
      texte: "Le code c'est comme l'humour, ça doit être compris.",
      auteur: "Inconnu",
      date: new Date(),
      estFavori: false,
      estPersonnelle: false
    },
    {
      id: 5,
      texte: "Qui plante un arbre plante un espoir.",
      auteur: "Proverbe français",
      date: new Date(),
      estFavori: false,
      estPersonnelle: false
    }
  ];

  private citations: Citation[] = [];

  constructor() {
    this.chargerCitations();
  }

  private chargerCitations(): void {
    const storedCitations = localStorage.getItem(this.STORAGE_KEY);
    if (storedCitations) {
      this.citations = JSON.parse(storedCitations);
      // Convertir les chaînes de caractères en objets Date
      this.citations.forEach(c => c.date = new Date(c.date));
    } else {
      this.citations = [...this.citationsParDefaut];
      this.sauvegarderCitations();
    }
  }

  private sauvegarderCitations(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.citations));
  }

  getCitations(): Citation[] {
    return this.citations;
  }

  getRandomCitation(): Citation {
    if (this.citations.length === 0) {
      return this.citationsParDefaut[0]; // Fallback
    }
    const randomIndex = Math.floor(Math.random() * this.citations.length);
    return this.citations[randomIndex];
  }

  ajouterCitation(citation: Citation): void {
    citation.id = this.generateId();
    citation.date = new Date(); //S'assurer que la date est actuelle
    citation.estPersonnelle = true; // Ecrite par l'utilisateur
    this.citations.unshift(citation); // Ajouter au début de la liste
    this.sauvegarderCitations();
  }

  supprimerCitation(id: number): void {
    this.citations = this.citations.filter(c => c.id !== id);
    this.sauvegarderCitations();
  }

  toggleFavori(id: number): void {
    const citation = this.citations.find(c => c.id === id);
    if (citation) {
      citation.estFavori = !citation.estFavori;
      this.sauvegarderCitations();
    }
  }

  private generateId(): number {
    if (this.citations.length === 0) return 1;
    return Math.max(...this.citations.map(c => c.id)) + 1;
  }

  resetCitations(): void {
    this.citations = [...this.citationsParDefaut];
    this.sauvegarderCitations();
  }
}

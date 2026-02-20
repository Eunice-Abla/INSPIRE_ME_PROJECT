import { Component, OnInit } from '@angular/core';
import { CitationService } from '../../services/citation-service';
import { Citation } from '../../models/citation.model';

type FilterType = 'all' | 'favorites' | 'personal';

@Component({
  selector: 'app-profil',
  standalone: false,
  templateUrl: './profil.html',
  styleUrl: './profil.scss',
})
export class Profil implements OnInit {
  citations: Citation[] = [];
  currentFilter: FilterType = 'all';

  constructor(private citationService: CitationService) { }

  ngOnInit(): void {
    this.loadCitations();
  }

  loadCitations(): void {
    this.citations = this.citationService.getCitations();
  }

  get filteredCitations(): Citation[] {
    switch (this.currentFilter) {
      case 'favorites':
        return this.citations.filter(c => c.estFavori);
      case 'personal':
        return this.citations.filter(c => c.estPersonnelle);
      default:
        return this.citations;
    }
  }

  setFilter(filter: FilterType): void {
    this.currentFilter = filter;
  }

  onToggleFavori(id: number): void {
    this.citationService.toggleFavori(id);
    this.loadCitations(); // Rafraîchir la liste pour mettre à jour l'interface
  }

  onDelete(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette citation ?')) {
      this.citationService.supprimerCitation(id);
      this.loadCitations();
    }
  }
}

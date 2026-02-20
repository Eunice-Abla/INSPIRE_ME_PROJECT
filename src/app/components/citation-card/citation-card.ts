import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Citation } from '../../models/citation.model';

@Component({
  selector: 'app-citation-card',
  standalone: false,
  templateUrl: './citation-card.html',
  styleUrl: './citation-card.scss',
})
export class CitationCard {
  @Input() citation!: Citation;
  @Output() toggleFavori = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();

  onToggleFavori(): void {
    this.toggleFavori.emit(this.citation.id);
  }

  onDelete(): void {
    this.delete.emit(this.citation.id);
  }

  share(platform: string): void {
    const text = `"${this.citation.texte}" - ${this.citation.auteur}`;
    const url = encodeURIComponent(window.location.href);
    const encodedText = encodeURIComponent(text);
    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${url}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${encodedText}`;
        break;
      case 'whatsapp':
        shareUrl = `https://api.whatsapp.com/send?text=${encodedText} ${url}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
  }
}

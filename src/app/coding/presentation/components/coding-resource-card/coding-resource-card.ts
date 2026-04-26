import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { CodingResourceEntity } from '../../../domain/coding-resource.entity';

/**
 * Card component for displaying a coding resource
 * @summary Displays coding resource information in a Material Design card
 * @author Brigitte Carhuaz
 */
@Component({
  selector: 'app-coding-resource-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    TranslateModule,
  ],
  templateUrl: './coding-resource-card.html',
  styleUrl: './coding-resource-card.css',
})
export class CodingResourceCard {
  resource = input.required<CodingResourceEntity>();

  goToWebsite(): void {
    window.open(this.resource().url, '_blank');
  }

  shareResource(): void {
    if (navigator.share) {
      navigator.share({
        title: this.resource().description,
        url: this.resource().url,
      });
    } else {
      navigator.clipboard.writeText(this.resource().url);
    }
  }
}

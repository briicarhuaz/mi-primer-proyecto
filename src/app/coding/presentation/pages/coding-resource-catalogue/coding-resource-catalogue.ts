import { Component, inject, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CodingResourceState } from '../../../application/coding-resource.state';
import { CodingResourceCard } from '../../components/coding-resource-card/coding-resource-card';

/**
 * Catalogue page component for displaying all coding resources
 * @summary Displays a grid of coding resource cards
 * @author Brigitte Carhuaz
 */
@Component({
  selector: 'app-coding-resource-catalogue',
  standalone: true,
  imports: [TranslateModule, MatProgressSpinnerModule, CodingResourceCard],
  templateUrl: './coding-resource-catalogue.html',
  styleUrl: './coding-resource-catalogue.css',
})
export class CodingResourceCatalogue implements OnInit {
  state = inject(CodingResourceState);

  ngOnInit(): void {
    this.state.loadAll();
  }
}

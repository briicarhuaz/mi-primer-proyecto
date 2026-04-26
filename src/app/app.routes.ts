import { Routes } from '@angular/router';
import { CodingResourceCatalogue } from './coding/presentation/pages/coding-resource-catalogue/coding-resource-catalogue';

export const routes: Routes = [
  { path: '', redirectTo: 'catalogue', pathMatch: 'full' },
  { path: 'catalogue', component: CodingResourceCatalogue },
];

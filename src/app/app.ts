import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Toolbar } from './shared/presentation/components/toolbar/toolbar';
import { Footer } from './shared/presentation/components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Toolbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private translate = inject(TranslateService);

  ngOnInit(): void {
    this.translate.setDefaultLang('en');
    this.translate.use('en');
    this.translate.setTranslation('en', {
      toolbar: { title: 'GreenTechHub' },
      catalogue: { title: 'Coding Resources Catalogue' },
      card: {
        types: 'Types',
        topics: 'Topics',
        levels: 'Levels',
        goToWebsite: 'Go To Website',
        shareResource: 'Share Resource',
      },
      footer: {
        copyright: 'Copyright © 2025 GreenTechHub. All rights reserved.',
        developedBy: 'Developed by Briguite Carhuaz - u20241d932',
      },
    });
    this.translate.setTranslation('es', {
      toolbar: { title: 'GreenTechHub' },
      catalogue: { title: 'Catálogo de Recursos de Programación' },
      card: {
        types: 'Tipos',
        topics: 'Temas',
        levels: 'Niveles',
        goToWebsite: 'Ir al Sitio Web',
        shareResource: 'Compartir Recurso',
      },
      footer: {
        copyright: 'Copyright © 2025 GreenTechHub. Todos los derechos reservados.',
        developedBy: 'Desarrollado por Briguite Carhuaz - u20241d932',
      },
    });
  }
}

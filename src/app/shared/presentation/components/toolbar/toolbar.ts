import { Component, inject } from '@angular/core';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, TranslateModule],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css',
})
export class Toolbar {
  private translate = inject(TranslateService);

  /**
   * Changes the application language
   * @param lang - Language code ('en' or 'es')
   */
  changeLanguage(lang: string): void {
    this.translate.use(lang);
  }
}

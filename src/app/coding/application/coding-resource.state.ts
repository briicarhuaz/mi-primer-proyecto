import { computed, inject, Injectable, signal } from '@angular/core';
import { CodingResourceEntity } from '../domain/coding-resource.entity';
import { CodingResourceService } from '../infrastructure/coding-resource.service';

/**
 * State management for coding resources using Angular Signals
 * @summary Manages the state of coding resources in the application
 * @author Brigitte Carhuaz
 */
@Injectable({ providedIn: 'root' })
export class CodingResourceState {
  private service = inject(CodingResourceService);

  private _resources = signal<CodingResourceEntity[]>([]);
  private _loading = signal<boolean>(false);

  readonly resources = computed(() => this._resources());
  readonly loading = computed(() => this._loading());

  /**
   * Loads all coding resources from the API
   */
  loadAll(): void {
    this._loading.set(true);
    this.service.getAll().subscribe({
      next: (data) => {
        this._resources.set(data);
        this._loading.set(false);
      },
      error: () => this._loading.set(false),
    });
  }
}

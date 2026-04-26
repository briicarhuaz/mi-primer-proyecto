import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { CodingResourceEntity } from '../domain/coding-resource.entity';
import { CodingResourceAssembler } from './coding-resource.assembler';
import { CodingResourceResource } from './coding-resource.resource';


@Injectable({ providedIn: 'root' })
export class CodingResourceService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.sampleapis.com/codingresources/codingResources';

  getAll(): Observable<CodingResourceEntity[]> {
    return this.http
      .get<CodingResourceResource[]>(this.apiUrl)
      .pipe(map((resources) => resources.map((r) => CodingResourceAssembler.toEntity(r))));
  }
}

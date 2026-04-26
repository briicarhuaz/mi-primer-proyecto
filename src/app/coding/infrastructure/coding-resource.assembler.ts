import { CodingResourceEntity } from '../domain/coding-resource.entity';
import { CodingResourceResource } from './coding-resource.resource';

/**
 * Assembler for converting API resources to domain entities
 * @summary Transforms raw API data into domain entities
 * @author Brigitte Carhuaz
 */
export class CodingResourceAssembler {
  /**
   * Converts a resource to an entity
   * @param resource - Raw API resource
   * @returns CodingResourceEntity
   */
  static toEntity(resource: CodingResourceResource): CodingResourceEntity {
    return {
      id: resource.id,
      description: resource.description,
      url: resource.url,
      types: resource.types,
      topics: resource.topics,
      levels: resource.levels,
    };
  }
}

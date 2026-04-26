/**
 * Entity representing a coding resource
 * @summary Defines the structure of a coding resource from the API
 * @author Briguite Carhuaz
 */
export interface CodingResourceEntity {
  id: number;
  description: string;
  url: string;
  types: string[];
  topics: string[];
  levels: string[];
}

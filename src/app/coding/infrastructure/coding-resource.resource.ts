/**
 * Resource representing the raw API response for a coding resource
 * @summary Maps the raw data structure received from the API
 * @author Briguite Carhuaz
 */
export interface CodingResourceResource {
  id: number;
  description: string;
  url: string;
  types: string[];
  topics: string[];
  levels: string[];
}

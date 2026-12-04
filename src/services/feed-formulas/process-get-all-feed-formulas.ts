import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllFeedFormulas } from '../../data/feed-formulas';
import type { FeedFormula } from '../../model/feed-formula';
/**
 * Loads all feed formulas.
 */
export const processGetAllFeedFormulas = async (client: CanonicalDataClient): Promise<FeedFormula[]> => {
  return getAllFeedFormulas(client);
};

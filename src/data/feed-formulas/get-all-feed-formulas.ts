import type { FeedFormula } from '../../model/feed-formula';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all feed formulas ordered by brand then name.
 */
export const getAllFeedFormulas = async (
  client: CanonicalDataClient,
): Promise<FeedFormula[]> =>
  invokeCanonicalDataOperation<FeedFormula[]>(client, 'getAllFeedFormulas', []);
